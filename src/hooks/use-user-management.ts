"use client";

import { useState, useEffect, useCallback } from 'react';
import { useFirestore } from '@/firebase';
import { createUserManagementService, UserCreateData, UserUpdateData, UserStats } from '@/lib/firestore/user-management';
import { User, UserRole } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export function useUserManagement() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const userManagementService = firestore ? createUserManagementService(firestore) : null;

  // Create a new user
  const createUser = useCallback(async (userData: UserCreateData): Promise<User | null> => {
    if (!userManagementService) {
      setError('User management service not available');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      const user = await userManagementService.createUser(userData);
      toast({ title: "User created successfully" });
      return user;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to create user';
      setError(errorMessage);
      toast({ 
        title: "Failed to create user", 
        description: errorMessage,
        variant: "destructive"
      });
      return null;
    } finally {
      setLoading(false);
    }
  }, [userManagementService, toast]);

  // Get user by ID
  const getUser = useCallback(async (uid: string): Promise<User | null> => {
    if (!userManagementService) {
      setError('User management service not available');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      return await userManagementService.getUser(uid);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to get user';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, [userManagementService]);

  // Update user
  const updateUser = useCallback(async (uid: string, updateData: UserUpdateData): Promise<boolean> => {
    if (!userManagementService) {
      setError('User management service not available');
      return false;
    }

    try {
      setLoading(true);
      setError(null);
      await userManagementService.updateUser(uid, updateData);
      toast({ title: "User updated successfully" });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to update user';
      setError(errorMessage);
      toast({ 
        title: "Failed to update user", 
        description: errorMessage,
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [userManagementService, toast]);

  // Delete user
  const deleteUser = useCallback(async (uid: string): Promise<boolean> => {
    if (!userManagementService) {
      setError('User management service not available');
      return false;
    }

    try {
      setLoading(true);
      setError(null);
      await userManagementService.deleteUser(uid);
      toast({ title: "User deleted successfully" });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to delete user';
      setError(errorMessage);
      toast({ 
        title: "Failed to delete user", 
        description: errorMessage,
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [userManagementService, toast]);

  // Get users by role
  const getUsersByRole = useCallback(async (role: UserRole): Promise<User[]> => {
    if (!userManagementService) {
      setError('User management service not available');
      return [];
    }

    try {
      setLoading(true);
      setError(null);
      return await userManagementService.getUsersByRole(role);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to get users by role';
      setError(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userManagementService]);

  // Search users
  const searchUsers = useCallback(async (searchTerm: string): Promise<User[]> => {
    if (!userManagementService) {
      setError('User management service not available');
      return [];
    }

    try {
      setLoading(true);
      setError(null);
      return await userManagementService.searchUsers(searchTerm);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to search users';
      setError(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  }, [userManagementService]);

  // Get user statistics
  const getUserStats = useCallback(async (): Promise<UserStats | null> => {
    if (!userManagementService) {
      setError('User management service not available');
      return null;
    }

    try {
      setLoading(true);
      setError(null);
      return await userManagementService.getUserStats();
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to get user statistics';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, [userManagementService]);

  // Enroll in course
  const enrollInCourse = useCallback(async (uid: string, courseId: string): Promise<boolean> => {
    if (!userManagementService) {
      setError('User management service not available');
      return false;
    }

    try {
      setLoading(true);
      setError(null);
      await userManagementService.enrollInCourse(uid, courseId);
      toast({ title: "Successfully enrolled in course" });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to enroll in course';
      setError(errorMessage);
      toast({ 
        title: "Failed to enroll in course", 
        description: errorMessage,
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [userManagementService, toast]);

  // Unenroll from course
  const unenrollFromCourse = useCallback(async (uid: string, courseId: string): Promise<boolean> => {
    if (!userManagementService) {
      setError('User management service not available');
      return false;
    }

    try {
      setLoading(true);
      setError(null);
      await userManagementService.unenrollFromCourse(uid, courseId);
      toast({ title: "Successfully unenrolled from course" });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to unenroll from course';
      setError(errorMessage);
      toast({ 
        title: "Failed to unenroll from course", 
        description: errorMessage,
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [userManagementService, toast]);

  // Check if user has specific role
  const hasRole = useCallback(async (uid: string, role: UserRole): Promise<boolean> => {
    if (!userManagementService) {
      return false;
    }

    try {
      return await userManagementService.hasRole(uid, role);
    } catch (err) {
      return false;
    }
  }, [userManagementService]);

  // Log user activity
  const logActivity = useCallback(async (uid: string, action: string, details?: any): Promise<void> => {
    if (!userManagementService) {
      return;
    }

    try {
      await userManagementService.logUserActivity(uid, action, details);
    } catch (err) {
      // Don't show error for activity logging failures
    }
  }, [userManagementService]);

  // Update user role
  const updateUserRole = useCallback(async (uid: string, newRole: UserRole, assignedBy: string): Promise<boolean> => {
    if (!userManagementService) {
      setError('User management service not available');
      return false;
    }

    try {
      setLoading(true);
      setError(null);
      await userManagementService.updateUserRole(uid, newRole, assignedBy);
      toast({ 
        title: "Role updated successfully", 
        description: `User role changed to ${newRole}` 
      });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to update user role';
      setError(errorMessage);
      toast({ 
        title: "Failed to update role", 
        description: errorMessage,
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [userManagementService, toast]);

  return {
    loading,
    error,
    createUser,
    getUser,
    updateUser,
    deleteUser,
    getUsersByRole,
    searchUsers,
    getUserStats,
    updateUserRole,
    enrollInCourse,
    unenrollFromCourse,
    hasRole,
    logActivity,
  };
}
