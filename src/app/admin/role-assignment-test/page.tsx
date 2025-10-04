"use client";

import { useState, useEffect } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useUserManagement } from '@/hooks/use-user-management';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, UserRole } from '@/lib/types';
import { Shield, GraduationCap, User as UserIcon, CheckCircle, AlertCircle } from 'lucide-react';

export default function RoleAssignmentTestPage() {
  const { user: currentUser, refreshUserData } = useAuthContext();
  const { getUsersByRole, updateUserRole } = useUserManagement();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<string[]>([]);

  const isAdminUser = currentUser?.uid === "Fy0uh8hKDSXz0RMQA4zkgf5JcgY2";

  useEffect(() => {
    if (isAdminUser) {
      loadUsers();
    }
  }, [isAdminUser]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const [students, instructors, admins] = await Promise.all([
        getUsersByRole('student'),
        getUsersByRole('instructor'),
        getUsersByRole('admin')
      ]);
      setUsers([...students, ...instructors, ...admins]);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const testRoleAssignment = async (userId: string, newRole: UserRole) => {
    if (!currentUser) return;
    
    const testMessage = `Testing role assignment: User ${userId} -> ${newRole}`;
    setTestResults(prev => [...prev, `🔄 ${testMessage}`]);
    
    try {
      const success = await updateUserRole(userId, newRole, currentUser.uid);
      if (success) {
        setTestResults(prev => [...prev, `✅ ${testMessage} - SUCCESS`]);
        await loadUsers();
        
        // If the role was changed for the current user, refresh their data
        if (userId === currentUser.uid) {
          await refreshUserData();
          setTestResults(prev => [...prev, `🔄 Refreshed current user data`]);
        }
      } else {
        setTestResults(prev => [...prev, `❌ ${testMessage} - FAILED`]);
      }
    } catch (error) {
      setTestResults(prev => [...prev, `❌ ${testMessage} - ERROR: ${error}`]);
    }
  };

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'admin': return <Shield className="h-4 w-4" />;
      case 'instructor': return <GraduationCap className="h-4 w-4" />;
      case 'student': return <UserIcon className="h-4 w-4" />;
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'instructor': return 'bg-blue-100 text-blue-800';
      case 'student': return 'bg-green-100 text-green-800';
    }
  };

  if (!isAdminUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white p-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-600 flex items-center gap-2">
              <AlertCircle className="h-6 w-6" />
              Access Denied
            </CardTitle>
            <CardDescription>
              This page is only accessible to the admin user with ID "Fy0uh8hKDSXz0RMQA4zkgf5JcgY2"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-royal-600">
              Current user ID: {currentUser?.uid || 'Not logged in'}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-royal-900 flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              Role Assignment Test
            </CardTitle>
            <CardDescription className="text-lg">
              Test the role assignment functionality for admin user "Fy0uh8hKDSXz0RMQA4zkgf5JcgY2"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Admin User Detected</h3>
                <p className="text-green-700">
                  User ID: {currentUser?.uid}
                </p>
                <p className="text-green-700">
                  Current Role: {currentUser?.role}
                </p>
              </div>
              
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">Test Instructions</h3>
                <ul className="text-blue-700 space-y-1">
                  <li>• Click the role buttons below to test role assignment</li>
                  <li>• Watch the test results in the log below</li>
                  <li>• Check if the user's role changes in the user list</li>
                  <li>• Verify that the current user's permissions update immediately</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-royal-900">Test Controls</CardTitle>
            <CardDescription>
              Test role assignment for different users
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button 
                  onClick={() => testRoleAssignment(currentUser.uid, 'student')}
                  variant="outline"
                  className="border-green-200 text-green-700 hover:bg-green-50"
                >
                  <UserIcon className="h-4 w-4 mr-2" />
                  Set Current User to Student
                </Button>
                <Button 
                  onClick={() => testRoleAssignment(currentUser.uid, 'instructor')}
                  variant="outline"
                  className="border-blue-200 text-blue-700 hover:bg-blue-50"
                >
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Set Current User to Instructor
                </Button>
                <Button 
                  onClick={() => testRoleAssignment(currentUser.uid, 'admin')}
                  variant="outline"
                  className="border-red-200 text-red-700 hover:bg-red-50"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Set Current User to Admin
                </Button>
              </div>
              
              <Button 
                onClick={loadUsers}
                disabled={loading}
                className="bg-royal-600 hover:bg-royal-700 text-white"
              >
                {loading ? 'Loading...' : 'Refresh User List'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Test Results */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-royal-900">Test Results</CardTitle>
            <CardDescription>
              Real-time log of role assignment tests
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
              {testResults.length === 0 ? (
                <div className="text-gray-500">No tests run yet...</div>
              ) : (
                testResults.map((result, index) => (
                  <div key={index} className="mb-1">
                    {result}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* User List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-royal-900">Current Users</CardTitle>
            <CardDescription>
              List of all users and their current roles
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
                <p className="mt-2 text-royal-600">Loading users...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {users.map((user) => (
                  <div key={user.uid} className="p-4 border border-royal-200 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-royal-100 rounded-full flex items-center justify-center">
                        {getRoleIcon(user.role)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-royal-900">{user.name}</h3>
                        <p className="text-sm text-royal-600">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getRoleColor(user.role)}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </Badge>
                      {user.uid === currentUser.uid && (
                        <Badge className="bg-royal-600 text-white">
                          Current User
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
