"use client";

import { useAuthContext } from '@/contexts/AuthContext';
import { useFirebase } from '@/firebase';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DebugPage() {
  const { user, loading: authLoading } = useAuthContext();
  const { auth, firestore } = useFirebase();
  const [firestoreTest, setFirestoreTest] = useState<string>('Not tested');
  const [userDoc, setUserDoc] = useState<any>(null);

  useEffect(() => {
    const testFirestore = async () => {
      if (!firestore || !auth.currentUser) {
        setFirestoreTest('No firestore or user');
        return;
      }

      try {
        // Test reading a simple collection
        const { collection, getDocs } = await import('firebase/firestore');
        const coursesRef = collection(firestore, 'courses');
        const snapshot = await getDocs(coursesRef);
        setFirestoreTest(`Success: Found ${snapshot.docs.length} courses`);
      } catch (error: any) {
        setFirestoreTest(`Error: ${error.message}`);
      }
    };

    testFirestore();
  }, [firestore, auth]);

  useEffect(() => {
    const fetchUserDoc = async () => {
      if (!firestore || !auth.currentUser) return;

      try {
        const { doc, getDoc } = await import('firebase/firestore');
        const userRef = doc(firestore, 'users', auth.currentUser.uid);
        const userSnap = await getDoc(userRef);
        setUserDoc(userSnap.exists() ? userSnap.data() : null);
      } catch (error) {
        console.error('Error fetching user doc:', error);
      }
    };

    fetchUserDoc();
  }, [firestore, auth]);

  const createAdminRole = async () => {
    if (!firestore || !auth.currentUser) return;

    try {
      const { doc, setDoc } = await import('firebase/firestore');
      const adminRoleRef = doc(firestore, 'roles_admin', auth.currentUser.uid);
      await setDoc(adminRoleRef, {
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        createdAt: new Date(),
        createdBy: auth.currentUser.uid
      });
      alert('Admin role created successfully!');
    } catch (error: any) {
      alert(`Error creating admin role: ${error.message}`);
    }
  };

  if (authLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">Debug Information</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Authentication Status</CardTitle>
        </CardHeader>
        <CardContent>
          <p><strong>User ID:</strong> {auth.currentUser?.uid || 'Not logged in'}</p>
          <p><strong>Email:</strong> {auth.currentUser?.email || 'Not available'}</p>
          <p><strong>Auth Context User:</strong> {user ? JSON.stringify(user, null, 2) : 'Not available'}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Firestore Test</CardTitle>
        </CardHeader>
        <CardContent>
          <p><strong>Status:</strong> {firestoreTest}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Document</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-gray-100 p-4 rounded">
            {userDoc ? JSON.stringify(userDoc, null, 2) : 'No user document found'}
          </pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Admin Role Management</CardTitle>
          <CardDescription>
            Create admin role for current user
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={createAdminRole}>
            Create Admin Role
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
