"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, FileText, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface Deadline {
  id: string;
  title: string;
  course: string;
  type: 'assignment' | 'quiz' | 'project' | 'exam';
  dueDate: string;
  dueTime: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'submitted' | 'overdue';
  description: string;
  points: number;
  estimatedTime: string;
}

export function UpcomingDeadlines() {
  // Mock data - in real app, this would come from Firestore
  const deadlines: Deadline[] = [
    {
      id: '1',
      title: 'React Component Project',
      course: 'Full Stack Web Development',
      type: 'project',
      dueDate: '2024-01-15',
      dueTime: '11:59 PM',
      priority: 'high',
      status: 'pending',
      description: 'Build a complete React application with state management',
      points: 100,
      estimatedTime: '8-10 hours'
    },
    {
      id: '2',
      title: 'Data Analysis Quiz',
      course: 'Python for Data Science',
      type: 'quiz',
      dueDate: '2024-01-12',
      dueTime: '2:00 PM',
      priority: 'medium',
      status: 'pending',
      description: 'Quiz on pandas and numpy operations',
      points: 50,
      estimatedTime: '1-2 hours'
    },
    {
      id: '3',
      title: 'Design System Assignment',
      course: 'UI/UX Design Fundamentals',
      type: 'assignment',
      dueDate: '2024-01-10',
      dueTime: '11:59 PM',
      priority: 'high',
      status: 'overdue',
      description: 'Create a comprehensive design system',
      points: 75,
      estimatedTime: '6-8 hours'
    },
    {
      id: '4',
      title: 'AWS Architecture Exam',
      course: 'AWS Cloud Architecture',
      type: 'exam',
      dueDate: '2024-01-20',
      dueTime: '10:00 AM',
      priority: 'high',
      status: 'pending',
      description: 'Final exam covering all course material',
      points: 200,
      estimatedTime: '3 hours'
    },
    {
      id: '5',
      title: 'API Integration Assignment',
      course: 'Full Stack Web Development',
      type: 'assignment',
      dueDate: '2024-01-08',
      dueTime: '11:59 PM',
      priority: 'medium',
      status: 'submitted',
      description: 'Integrate external APIs into your application',
      points: 60,
      estimatedTime: '4-6 hours'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-blue-100 text-blue-800';
      case 'submitted': return 'bg-green-100 text-green-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'assignment': return <FileText className="h-4 w-4" />;
      case 'quiz': return <FileText className="h-4 w-4" />;
      case 'project': return <FileText className="h-4 w-4" />;
      case 'exam': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyColor = (days: number, status: string) => {
    if (status === 'overdue') return 'text-red-600';
    if (status === 'submitted') return 'text-green-600';
    if (days <= 1) return 'text-red-600';
    if (days <= 3) return 'text-orange-600';
    return 'text-royal-600';
  };

  // Sort deadlines by due date
  const sortedDeadlines = [...deadlines].sort((a, b) => {
    if (a.status === 'submitted' && b.status !== 'submitted') return 1;
    if (a.status !== 'submitted' && b.status === 'submitted') return -1;
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-royal-900 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-royal-600" />
              Upcoming Deadlines
            </CardTitle>
            <CardDescription className="text-royal-600">
              Stay on top of your assignments
            </CardDescription>
          </div>
          <Button asChild variant="outline" size="sm" className="border-royal-200 text-royal-700 hover:bg-royal-50">
            <Link href="/student/assignments">
              View All
              <ExternalLink className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {sortedDeadlines.map((deadline) => {
          const daysUntilDue = getDaysUntilDue(deadline.dueDate);
          const isOverdue = deadline.status === 'overdue' || (daysUntilDue < 0 && deadline.status !== 'submitted');
          
          return (
            <div 
              key={deadline.id} 
              className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
                isOverdue 
                  ? 'border-red-200 bg-red-50' 
                  : deadline.status === 'submitted'
                  ? 'border-green-200 bg-green-50'
                  : 'border-royal-100 hover:border-royal-200'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    isOverdue ? 'bg-red-100' : 
                    deadline.status === 'submitted' ? 'bg-green-100' : 
                    'bg-royal-100'
                  }`}>
                    {getTypeIcon(deadline.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-royal-900 mb-1">{deadline.title}</h3>
                    <p className="text-sm text-royal-600">{deadline.course}</p>
                    <p className="text-sm text-royal-500 mt-1">{deadline.description}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-2">
                    <Badge className={`${getPriorityColor(deadline.priority)} border-0 text-xs`}>
                      {deadline.priority}
                    </Badge>
                    <Badge className={`${getStatusColor(deadline.status)} border-0 text-xs`}>
                      {deadline.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-royal-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{deadline.dueDate} at {deadline.dueTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-semibold">{deadline.points} pts</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{deadline.estimatedTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isOverdue ? (
                    <div className="flex items-center gap-1 text-red-600 text-sm font-semibold">
                      <AlertTriangle className="h-4 w-4" />
                      Overdue
                    </div>
                  ) : deadline.status === 'submitted' ? (
                    <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                      <CheckCircle className="h-4 w-4" />
                      Submitted
                    </div>
                  ) : (
                    <div className={`text-sm font-semibold ${getUrgencyColor(daysUntilDue, deadline.status)}`}>
                      {daysUntilDue === 0 ? 'Due today' : 
                       daysUntilDue === 1 ? 'Due tomorrow' : 
                       daysUntilDue > 0 ? `${daysUntilDue} days left` : 
                       'Overdue'}
                    </div>
                  )}
                </div>
              </div>

              {deadline.status !== 'submitted' && (
                <div className="mt-3 pt-3 border-t border-royal-200">
                  <Button asChild size="sm" className="bg-royal-600 hover:bg-royal-700 text-white">
                    <Link href={`/student/assignments/${deadline.id}`}>
                      {isOverdue ? 'Submit Now' : 'View Details'}
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          );
        })}

        {/* Empty State */}
        {deadlines.length === 0 && (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-royal-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-royal-900 mb-2">No upcoming deadlines</h3>
            <p className="text-royal-600">You're all caught up! Great job!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
