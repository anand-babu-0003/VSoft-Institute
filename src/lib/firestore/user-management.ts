import { 
  doc, 
  collection, 
  getDoc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  getDocs,
  addDoc,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { User as FirebaseUser } from 'firebase/auth';
import { User, UserRole, UserRoleDocument } from '@/lib/types';

export interface UserCreateData {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  phone?: string;
  bio?: string;
  specialization?: string;
  experience?: string;
  enrolledCourses?: string[];
  assignedBy?: string; // For instructor/admin creation
}

export interface UserUpdateData {
  name?: string;
  profileImage?: string;
  phone?: string;
  bio?: string;
  specialization?: string;
  experience?: string;
  enrolledCourses?: string[];
  isActive?: boolean;
  role?: UserRole;
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  students: number;
  instructors: number;
  admins: number;
  recentSignups: number;
}

export class UserManagementService {
  private firestore: any;

  constructor(firestore: any) {
    this.firestore = firestore;
  }

  // Create a new user
  async createUser(userData: UserCreateData): Promise<User> {
    try {
      const userRef = doc(this.firestore, 'users', userData.uid);
      
      const newUser: User = {
        uid: userData.uid,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        profileImage: userData.profileImage || '',
        phone: userData.phone || '',
        bio: userData.bio || '',
        specialization: userData.specialization || (userData.role === 'instructor' ? 'General' : ''),
        experience: userData.experience || (userData.role === 'instructor' ? '0 years' : ''),
        enrolledCourses: userData.enrolledCourses || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      };

      await setDoc(userRef, newUser);

      // Create role document for admin/instructor roles
      if (userData.role === 'admin' || userData.role === 'instructor') {
        await this.createRoleDocument(userData.uid, userData.role, userData.assignedBy || 'self-registration');
      }

      return newUser;
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Failed to create user');
    }
  }

  // Get user by ID
  async getUser(uid: string): Promise<User | null> {
    try {
      const userRef = doc(this.firestore, 'users', uid);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        return userSnap.data() as User;
      }
      return null;
    } catch (error) {
      console.error('Error getting user:', error);
      throw new Error('Failed to get user');
    }
  }

  // Update user data
  async updateUser(uid: string, updateData: UserUpdateData): Promise<void> {
    try {
      const userRef = doc(this.firestore, 'users', uid);
      await updateDoc(userRef, {
        ...updateData,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error updating user:', error);
      throw new Error('Failed to update user');
    }
  }

  // Delete user (soft delete by setting isActive to false)
  async deleteUser(uid: string): Promise<void> {
    try {
      const userRef = doc(this.firestore, 'users', uid);
      await updateDoc(userRef, {
        isActive: false,
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error deleting user:', error);
      throw new Error('Failed to delete user');
    }
  }

  // Get all users with pagination
  async getUsers(limitCount: number = 50, lastDoc?: any): Promise<{ users: User[], lastDoc: any }> {
    try {
      let q = query(
        collection(this.firestore, 'users'),
        where('isActive', '==', true),
        orderBy('createdAt', 'desc'),
        limit(limitCount)
      );

      if (lastDoc) {
        q = query(q, startAfter(lastDoc));
      }

      const querySnapshot = await getDocs(q);
      const users: User[] = [];
      
      querySnapshot.forEach((doc) => {
        users.push(doc.data() as User);
      });

      const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
      
      return {
        users,
        lastDoc: lastVisible
      };
    } catch (error) {
      console.error('Error getting users:', error);
      throw new Error('Failed to get users');
    }
  }

  // Get users by role
  async getUsersByRole(role: UserRole): Promise<User[]> {
    try {
      const q = query(
        collection(this.firestore, 'users'),
        where('role', '==', role),
        where('isActive', '==', true),
        orderBy('createdAt', 'desc')
      );

      const querySnapshot = await getDocs(q);
      const users: User[] = [];
      
      querySnapshot.forEach((doc) => {
        users.push(doc.data() as User);
      });

      return users;
    } catch (error) {
      console.error('Error getting users by role:', error);
      throw new Error('Failed to get users by role');
    }
  }

  // Search users
  async searchUsers(searchTerm: string): Promise<User[]> {
    try {
      const q = query(
        collection(this.firestore, 'users'),
        where('isActive', '==', true),
        orderBy('name')
      );

      const querySnapshot = await getDocs(q);
      const users: User[] = [];
      
      querySnapshot.forEach((doc) => {
        const user = doc.data() as User;
        if (
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
        ) {
          users.push(user);
        }
      });

      return users;
    } catch (error) {
      console.error('Error searching users:', error);
      throw new Error('Failed to search users');
    }
  }

  // Get user statistics
  async getUserStats(): Promise<UserStats> {
    try {
      const usersQuery = query(
        collection(this.firestore, 'users'),
        where('isActive', '==', true)
      );

      const querySnapshot = await getDocs(usersQuery);
      const users: User[] = [];
      
      querySnapshot.forEach((doc) => {
        users.push(doc.data() as User);
      });

      const now = new Date();
      const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));

      const stats: UserStats = {
        totalUsers: users.length,
        activeUsers: users.filter(user => user.isActive).length,
        students: users.filter(user => user.role === 'student').length,
        instructors: users.filter(user => user.role === 'instructor').length,
        admins: users.filter(user => user.role === 'admin').length,
        recentSignups: users.filter(user => 
          new Date(user.createdAt) > thirtyDaysAgo
        ).length,
      };

      return stats;
    } catch (error) {
      console.error('Error getting user stats:', error);
      throw new Error('Failed to get user statistics');
    }
  }

  // Create role document for admin/instructor roles
  async createRoleDocument(uid: string, role: UserRole, assignedBy: string): Promise<void> {
    try {
      const roleRef = doc(this.firestore, 'user_roles', uid);
      const roleDoc: UserRoleDocument = {
        id: uid,
        userId: uid,
        role,
        assignedBy,
        assignedAt: new Date().toISOString(),
        isActive: true,
      };

      await setDoc(roleRef, roleDoc);
    } catch (error) {
      console.error('Error creating role document:', error);
      throw new Error('Failed to create role document');
    }
  }

  // Update user role
  async updateUserRole(uid: string, newRole: UserRole, assignedBy: string): Promise<void> {
    try {
      // Update user document
      const userRef = doc(this.firestore, 'users', uid);
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: new Date().toISOString(),
      });

      // Update or create role document
      const roleRef = doc(this.firestore, 'user_roles', uid);
      const roleDoc: UserRoleDocument = {
        id: uid,
        userId: uid,
        role: newRole,
        assignedBy,
        assignedAt: new Date().toISOString(),
        isActive: true,
      };

      await setDoc(roleRef, roleDoc);
    } catch (error) {
      console.error('Error updating user role:', error);
      throw new Error('Failed to update user role');
    }
  }

  // Enroll user in course
  async enrollInCourse(uid: string, courseId: string): Promise<void> {
    try {
      const userRef = doc(this.firestore, 'users', uid);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        const user = userSnap.data() as User;
        const enrolledCourses = user.enrolledCourses || [];
        
        if (!enrolledCourses.includes(courseId)) {
          enrolledCourses.push(courseId);
          await updateDoc(userRef, {
            enrolledCourses,
            updatedAt: new Date().toISOString(),
          });
        }
      }
    } catch (error) {
      console.error('Error enrolling in course:', error);
      throw new Error('Failed to enroll in course');
    }
  }

  // Unenroll user from course
  async unenrollFromCourse(uid: string, courseId: string): Promise<void> {
    try {
      const userRef = doc(this.firestore, 'users', uid);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        const user = userSnap.data() as User;
        const enrolledCourses = user.enrolledCourses || [];
        const updatedCourses = enrolledCourses.filter(id => id !== courseId);
        
        await updateDoc(userRef, {
          enrolledCourses: updatedCourses,
          updatedAt: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Error unenrolling from course:', error);
      throw new Error('Failed to unenroll from course');
    }
  }

  // Get user's enrolled courses
  async getUserEnrolledCourses(uid: string): Promise<string[]> {
    try {
      const user = await this.getUser(uid);
      return user?.enrolledCourses || [];
    } catch (error) {
      console.error('Error getting enrolled courses:', error);
      throw new Error('Failed to get enrolled courses');
    }
  }

  // Check if user has specific role
  async hasRole(uid: string, role: UserRole): Promise<boolean> {
    try {
      const user = await this.getUser(uid);
      return user?.role === role && user?.isActive === true;
    } catch (error) {
      console.error('Error checking user role:', error);
      return false;
    }
  }

  // Get user activity (recent actions)
  async getUserActivity(uid: string, limitCount: number = 20): Promise<any[]> {
    try {
      const q = query(
        collection(this.firestore, 'user_activity'),
        where('userId', '==', uid),
        orderBy('timestamp', 'desc'),
        limit(limitCount)
      );

      const querySnapshot = await getDocs(q);
      const activities: any[] = [];
      
      querySnapshot.forEach((doc) => {
        activities.push({
          id: doc.id,
          ...doc.data()
        });
      });

      return activities;
    } catch (error) {
      console.error('Error getting user activity:', error);
      return [];
    }
  }

  // Log user activity
  async logUserActivity(uid: string, action: string, details?: any): Promise<void> {
    try {
      const activityRef = collection(this.firestore, 'user_activity');
      await addDoc(activityRef, {
        userId: uid,
        action,
        details: details || {},
        timestamp: serverTimestamp(),
        createdAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error logging user activity:', error);
      // Don't throw error for activity logging failures
    }
  }
}

// Helper function to create user management service
export function createUserManagementService(firestore: any) {
  return new UserManagementService(firestore);
}
