"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Users, Plus, Edit, Video, BookOpen } from 'lucide-react';
import { useDashboard } from '@/hooks/use-dashboard';
import { useAuthContext } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

interface ScheduleItem {
  id: string;
  title: string;
  type: 'Live Class' | 'Office Hours' | 'Workshop' | 'Q&A';
  date: string;
  time: string;
  students: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  description: string;
  courseId?: string;
}

export default function InstructorSchedulePage() {
  const { user } = useAuthContext();
  const { getInstructorCourses } = useDashboard();
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchedule = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        // Get instructor's courses to create schedule items
        const courses = await getInstructorCourses(user.uid);
        
        // Generate schedule items based on courses
        const scheduleItems: ScheduleItem[] = courses.map((course, index) => ({
          id: `schedule-${course.id}`,
          title: `${course.title} - Session ${index + 1}`,
          type: 'Live Class' as const,
          date: course.startDate || new Date().toISOString().split('T')[0],
          time: '10:00 AM - 12:00 PM',
          students: course.enrolledStudents || 0,
          status: new Date(course.startDate || '') > new Date() ? 'upcoming' as const : 'completed' as const,
          description: course.description || 'Course session',
          courseId: course.id
        }));

        // Add some additional schedule items
        const additionalItems: ScheduleItem[] = [
          {
            id: 'office-hours-1',
            title: 'Office Hours - Q&A Session',
            type: 'Office Hours',
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '2:00 PM - 3:00 PM',
            students: 15,
            status: 'upcoming',
            description: 'Answer student questions about course content'
          },
          {
            id: 'workshop-1',
            title: 'Advanced Concepts Workshop',
            type: 'Workshop',
            date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            time: '9:00 AM - 11:00 AM',
            students: 30,
            status: 'upcoming',
            description: 'Deep dive into advanced course concepts'
          }
        ];

        setSchedule([...scheduleItems, ...additionalItems]);
      } catch (error) {
        console.error('Error fetching schedule:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [user, getInstructorCourses]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Live Class': return <Video className="h-4 w-4" />;
      case 'Office Hours': return <Users className="h-4 w-4" />;
      case 'Workshop': return <BookOpen className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Live Class': return 'bg-purple-100 text-purple-800';
      case 'Office Hours': return 'bg-yellow-100 text-yellow-800';
      case 'Workshop': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-royal-900">Schedule</h1>
            <p className="text-royal-600 mt-2">Manage your classes and office hours</p>
          </div>
        </div>
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
          <p className="text-royal-600 ml-4">Loading schedule...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-royal-900">Schedule</h1>
          <p className="text-royal-600 mt-2">Manage your classes and office hours</p>
        </div>
        <Button className="bg-royal-600 hover:bg-royal-700">
          <Plus className="h-4 w-4 mr-2" />
          Schedule New Session
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Total Sessions</p>
                <p className="text-2xl font-bold text-royal-900">{schedule.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-royal-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Upcoming</p>
                <p className="text-2xl font-bold text-royal-900">
                  {schedule.filter(s => s.status === 'upcoming').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-royal-600">Completed</p>
                <p className="text-2xl font-bold text-royal-900">
                  {schedule.filter(s => s.status === 'completed').length}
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
                <p className="text-sm font-medium text-royal-600">Total Students</p>
                <p className="text-2xl font-bold text-royal-900">
                  {schedule.reduce((sum, s) => sum + s.students, 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Schedule List */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Upcoming Sessions</CardTitle>
          <CardDescription>Your scheduled classes and office hours</CardDescription>
        </CardHeader>
        <CardContent>
          {schedule.length === 0 ? (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 text-royal-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-royal-900 mb-2">No sessions scheduled</h3>
              <p className="text-royal-600 mb-4">Start by creating your first session or course.</p>
              <Button className="bg-royal-600 hover:bg-royal-700">
                <Plus className="h-4 w-4 mr-2" />
                Schedule New Session
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {schedule.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-4 border border-royal-200 rounded-lg hover:bg-royal-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-royal-100">
                      {getTypeIcon(session.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-royal-900">{session.title}</h3>
                        <Badge className={getStatusColor(session.status)}>
                          {session.status}
                        </Badge>
                        <Badge className={getTypeColor(session.type)}>
                          {session.type}
                        </Badge>
                      </div>
                      <p className="text-royal-600 text-sm mb-2">{session.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-royal-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{session.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{session.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>{session.students} students</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    {session.status === 'upcoming' && (
                      <Button variant="ghost" size="sm" className="text-green-600">
                        Start Session
                      </Button>
                    )}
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