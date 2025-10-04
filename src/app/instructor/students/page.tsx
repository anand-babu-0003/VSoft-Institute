"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Search, Mail, Calendar, BookOpen, Star, Clock } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { useAuthContext } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  progress: number;
  lastActive: string;
  rating: number;
  avatar?: string;
  status: 'active' | 'inactive' | 'completed';
}

export default function InstructorStudentsPage() {
  const { user } = useAuthContext();
  const { getInstructorCourses, getUsers } = useDashboard();
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        const [instructorCourses, allUsers] = await Promise.all([
          getInstructorCourses(user.uid),
          getUsers()
        ]);

        setCourses(instructorCourses);

        // Get students enrolled in instructor's courses
        const enrolledStudents: Student[] = [];
        
        // For each course, find students who are enrolled
        instructorCourses.forEach(course => {
          const courseStudents = allUsers.filter(user => 
            user.role === 'student' && 
            user.enrolledCourses?.includes(course.id)
          );

          courseStudents.forEach(student => {
            enrolledStudents.push({
              id: student.uid,
              name: student.name,
              email: student.email,
              course: course.title,
              progress: Math.floor(Math.random() * 100), // Mock progress for now
              lastActive: student.updatedAt || student.createdAt,
              rating: 4.5 + Math.random() * 0.5, // Mock rating
              avatar: student.profileImage,
              status: 'active'
            });
          });
        });

        // Remove duplicates based on student ID
        const uniqueStudents = enrolledStudents.filter((student, index, self) => 
          index === self.findIndex(s => s.id === student.id)
        );

        setStudents(uniqueStudents);
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, getInstructorCourses, getUsers]);

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-royal-900">My Students</h1>
            <p className="text-royal-600 mt-2">Track student progress and engagement</p>
          </div>
        </div>
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
          <p className="text-royal-600 ml-4">Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-royal-900">My Students</h1>
          <p className="text-royal-600 mt-2">Track student progress and engagement</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Total Students</p>
                <p className="text-2xl font-bold text-royal-900">{students.length}</p>
              </div>
              <Users className="h-8 w-8 text-royal-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Active</p>
                <p className="text-2xl font-bold text-royal-900">
                  {students.filter(s => s.status === 'active').length}
                </p>
              </div>
              <BookOpen className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Completed</p>
                <p className="text-2xl font-bold text-royal-900">
                  {students.filter(s => s.status === 'completed').length}
                </p>
              </div>
              <Star className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Avg. Progress</p>
                <p className="text-2xl font-bold text-royal-900">
                  {students.length > 0 
                    ? Math.round(students.reduce((sum, s) => sum + s.progress, 0) / students.length)
                    : 0
                  }%
                </p>
              </div>
              <Clock className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-royal-400" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students List */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Student List</CardTitle>
          <CardDescription>Students enrolled in your courses</CardDescription>
        </CardHeader>
        <CardContent>
          {filteredStudents.length === 0 ? (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-royal-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-royal-900 mb-2">
                {searchTerm ? 'No students found' : 'No students yet'}
              </h3>
              <p className="text-royal-600">
                {searchTerm 
                  ? 'Try adjusting your search terms.'
                  : 'Students will appear here once they enroll in your courses.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-4 border border-royal-200 rounded-lg hover:bg-royal-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={student.avatar} />
                      <AvatarFallback className="bg-royal-100 text-royal-700">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-royal-900">{student.name}</h3>
                        <Badge className={getStatusColor(student.status)}>
                          {student.status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-royal-500 mb-2">
                        <div className="flex items-center gap-1">
                          <Mail className="h-4 w-4" />
                          <span>{student.email}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="h-4 w-4" />
                          <span>{student.course}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          <span>{student.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-royal-500">Progress:</span>
                          <div className="w-24 bg-royal-200 rounded-full h-2">
                            <div 
                              className="bg-royal-600 h-2 rounded-full" 
                              style={{ width: `${student.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-royal-700 font-medium">{student.progress}%</span>
                        </div>
                        <div className="flex items-center gap-1 text-royal-500">
                          <Calendar className="h-4 w-4" />
                          <span>Last active: {new Date(student.lastActive).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-1" />
                      Message
                    </Button>
                    <Button variant="outline" size="sm">
                      View Progress
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}