"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';
import { User, UserRole } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { createUserManagementService } from '@/lib/firestore/user-management';

interface AuthContextType {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string, role?: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
  refreshUserData: () => Promise<void>;
  isAdmin: boolean;
  isInstructor: boolean;
  isStudent: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  // Add error boundary
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Authentication Error</h1>
          <p className="text-royal-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  useEffect(() => {
    if (!auth) {
      console.log('Auth not available yet');
      setLoading(false);
      return;
    }

    console.log('Setting up auth state listener');
    const unsubscribe = onAuthStateChanged(
      auth, 
      async (firebaseUser) => {
        console.log('Auth state changed:', firebaseUser ? 'User logged in' : 'User logged out');
        setFirebaseUser(firebaseUser);
        
        if (firebaseUser && firestore) {
          try {
            console.log('Fetching user data for:', firebaseUser.uid);
            // Get user document from Firestore
            const userDoc = await getDoc(doc(firestore, 'users', firebaseUser.uid));
            
            if (userDoc.exists()) {
              const userData = userDoc.data() as User;
              console.log('User data found:', userData);
              
              // Check user role from user_roles collection
              try {
                const roleDoc = await getDoc(doc(firestore, 'user_roles', firebaseUser.uid));
                if (roleDoc.exists()) {
                  const roleData = roleDoc.data();
                  console.log('Role data found:', roleData);
                  setUser({ ...userData, uid: firebaseUser.uid, role: roleData.role || userData.role });
                } else {
                  // Fallback to checking roles_admin collection for backward compatibility
                  const adminRoleDoc = await getDoc(doc(firestore, 'roles_admin', firebaseUser.uid));
                  if (adminRoleDoc.exists()) {
                    console.log('Admin role found for user (legacy)');
                    setUser({ ...userData, uid: firebaseUser.uid, role: 'admin' });
                  } else {
                    setUser({ ...userData, uid: firebaseUser.uid });
                  }
                }
              } catch (roleError) {
                console.error('Error checking user role:', roleError);
                setUser({ ...userData, uid: firebaseUser.uid });
              }
            } else {
              console.log('Creating new user document');
              // Create user document if it doesn't exist
              const newUser: User = {
                uid: firebaseUser.uid,
                name: firebaseUser.displayName || '',
                email: firebaseUser.email || '',
                role: 'student', // Default role
                enrolledCourses: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                isActive: true,
              };
              
              await setDoc(doc(firestore, 'users', firebaseUser.uid), newUser);
              setUser(newUser);
              console.log('New user created:', newUser);
            }
          } catch (error) {
            console.error('Error fetching user data:', error);
            setError(`Failed to fetch user data: ${error instanceof Error ? error.message : 'Unknown error'}`);
            setUser(null);
          }
        } else {
          console.log('No firebase user or firestore not available');
          setUser(null);
        }
        
        setLoading(false);
      },
      (error) => {
        console.error('Auth state change error:', error);
        setError(`Authentication error: ${error.message}`);
        setLoading(false);
      }
    );

    return () => {
      console.log('Cleaning up auth listener');
      unsubscribe();
    };
  }, [auth, firestore]);

  const signIn = async (email: string, password: string) => {
    if (!auth) throw new Error('Auth not initialized');
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    }
  };

  const signUp = async (email: string, password: string, name: string, role: UserRole = 'student') => {
    if (!auth || !firestore) throw new Error('Auth or Firestore not initialized');
    
    try {
      setLoading(true);
      setError(null);
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;
      
      // Use user management service
      const userManagementService = createUserManagementService(firestore);
      const newUser = await userManagementService.createUser({
        uid: firebaseUser.uid,
        name,
        email,
        role,
        assignedBy: 'self-registration'
      });

      setUser(newUser);
    } catch (error) {
      console.error('Sign up error:', error);
      setError(error instanceof Error ? error.message : 'Sign up failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    if (!auth) throw new Error('Auth not initialized');
    
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const updateUserProfile = async (updates: Partial<User>) => {
    if (!firestore || !user) throw new Error('Firestore or user not initialized');
    
    try {
      const updatedUser = { ...user, ...updates, updatedAt: new Date().toISOString() };
      await updateDoc(doc(firestore, 'users', user.uid), updatedUser);
      setUser(updatedUser);
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  };

  const refreshUserData = async () => {
    if (!firebaseUser || !firestore) return;
    
    try {
      console.log('Refreshing user data for:', firebaseUser.uid);
      // Get user document from Firestore
      const userDoc = await getDoc(doc(firestore, 'users', firebaseUser.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data() as User;
        console.log('Refreshed user data found:', userData);
        
        // Check user role from user_roles collection
        try {
          const roleDoc = await getDoc(doc(firestore, 'user_roles', firebaseUser.uid));
          if (roleDoc.exists()) {
            const roleData = roleDoc.data();
            console.log('Refreshed role data found:', roleData);
            setUser({ ...userData, uid: firebaseUser.uid, role: roleData.role || userData.role });
          } else {
            // Fallback to checking roles_admin collection for backward compatibility
            const adminRoleDoc = await getDoc(doc(firestore, 'roles_admin', firebaseUser.uid));
            if (adminRoleDoc.exists()) {
              console.log('Admin role found for user (legacy)');
              setUser({ ...userData, uid: firebaseUser.uid, role: 'admin' });
            } else {
              setUser({ ...userData, uid: firebaseUser.uid });
            }
          }
        } catch (roleError) {
          console.error('Error checking user role:', roleError);
          setUser({ ...userData, uid: firebaseUser.uid });
        }
      }
    } catch (error) {
      console.error('Error refreshing user data:', error);
    }
  };

  const isAdmin = user?.role === 'admin';
  const isInstructor = user?.role === 'instructor';
  const isStudent = user?.role === 'student';

  const value: AuthContextType = {
    user,
    firebaseUser,
    loading,
    signIn,
    signUp,
    logout,
    updateUserProfile,
    refreshUserData,
    isAdmin,
    isInstructor,
    isStudent,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
