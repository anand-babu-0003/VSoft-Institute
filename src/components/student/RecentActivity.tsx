"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Activity, BookOpen, Award, Clock, MessageCircle, Bell, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface ActivityItem {
  id: string;
  type: 'lesson_completed' | 'assignment_submitted' | 'achievement_earned' | 'course_enrolled' | 'announcement' | 'discussion';
  title: string;
  description: string;
  timestamp: string;
  course?: string;
  points?: number;
  isRead: boolean;
  priority: 'high' | 'medium' | 'low';
}

export function RecentActivity() {
  // Mock data - in real app, this would come from Firestore
  const activities: ActivityItem[] = [
    {
      id: '1',
      type: 'lesson_completed',
      title: 'Completed React Hooks Lesson',
      description: 'You finished the "useState and useEffect" lesson in Full Stack Web Development',
      timestamp: '2 hours ago',
      course: 'Full Stack Web Development',
      points: 10,
      isRead: false,
      priority: 'medium'
    },
    {
      id: '2',
      type: 'achievement_earned',
      title: 'Code Warrior Achievement',
      description: 'Congratulations! You\'ve completed 10 coding exercises in a row',
      timestamp: '4 hours ago',
      course: 'Full Stack Web Development',
      points: 50,
      isRead: false,
      priority: 'high'
    },
    {
      id: '3',
      type: 'assignment_submitted',
      title: 'API Integration Assignment Submitted',
      description: 'Your assignment has been submitted and is under review',
      timestamp: '1 day ago',
      course: 'Full Stack Web Development',
      points: 60,
      isRead: true,
      priority: 'medium'
    },
    {
      id: '4',
      type: 'announcement',
      title: 'New Course Material Available',
      description: 'New lessons have been added to Python for Data Science course',
      timestamp: '2 days ago',
      course: 'Python for Data Science',
      isRead: true,
      priority: 'low'
    },
    {
      id: '5',
      type: 'discussion',
      title: 'New Discussion Reply',
      description: 'Sarah replied to your question about pandas data manipulation',
      timestamp: '3 days ago',
      course: 'Python for Data Science',
      isRead: true,
      priority: 'low'
    },
    {
      id: '6',
      type: 'course_enrolled',
      title: 'Enrolled in UI/UX Design',
      description: 'Welcome to UI/UX Design Fundamentals! Your learning journey begins now',
      timestamp: '1 week ago',
      course: 'UI/UX Design Fundamentals',
      isRead: true,
      priority: 'medium'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'lesson_completed': return <BookOpen className="h-4 w-4" />;
      case 'assignment_submitted': return <BookOpen className="h-4 w-4" />;
      case 'achievement_earned': return <Award className="h-4 w-4" />;
      case 'course_enrolled': return <BookOpen className="h-4 w-4" />;
      case 'announcement': return <Bell className="h-4 w-4" />;
      case 'discussion': return <MessageCircle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'lesson_completed': return 'bg-green-100 text-green-800';
      case 'assignment_submitted': return 'bg-blue-100 text-blue-800';
      case 'achievement_earned': return 'bg-yellow-100 text-yellow-800';
      case 'course_enrolled': return 'bg-purple-100 text-purple-800';
      case 'announcement': return 'bg-orange-100 text-orange-800';
      case 'discussion': return 'bg-cyan-100 text-cyan-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const unreadCount = activities.filter(activity => !activity.isRead).length;

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-royal-900 flex items-center gap-2">
              <Activity className="h-5 w-5 text-royal-600" />
              Recent Activity
              {unreadCount > 0 && (
                <Badge className="bg-red-500 text-white text-xs">
                  {unreadCount}
                </Badge>
              )}
            </CardTitle>
            <CardDescription className="text-royal-600">
              Your latest learning updates
            </CardDescription>
          </div>
          <Button asChild variant="outline" size="sm" className="border-royal-200 text-royal-700 hover:bg-royal-50">
            <Link href="/student/notifications">
              View All
              <ExternalLink className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.slice(0, 5).map((activity) => (
          <div 
            key={activity.id} 
            className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
              !activity.isRead 
                ? 'border-royal-200 bg-royal-50' 
                : 'border-royal-100 hover:border-royal-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`font-semibold ${!activity.isRead ? 'text-royal-900' : 'text-royal-700'}`}>
                    {activity.title}
                  </h3>
                  <div className="flex items-center gap-2 ml-2">
                    {!activity.isRead && (
                      <div className="w-2 h-2 bg-royal-600 rounded-full"></div>
                    )}
                    <Badge className={`${getPriorityColor(activity.priority)} border-0 text-xs`}>
                      {activity.priority}
                    </Badge>
                  </div>
                </div>
                
                <p className="text-sm text-royal-600 mb-2">{activity.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-royal-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{activity.timestamp}</span>
                    </div>
                    {activity.course && (
                      <span className="font-medium">{activity.course}</span>
                    )}
                  </div>
                  
                  {activity.points && (
                    <div className="flex items-center gap-1 text-sm font-semibold text-royal-600">
                      <Award className="h-4 w-4" />
                      +{activity.points} pts
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Show More Button */}
        {activities.length > 5 && (
          <div className="pt-4 border-t border-royal-200">
            <Button asChild variant="outline" className="w-full border-royal-200 text-royal-700 hover:bg-royal-50">
              <Link href="/student/notifications">
                View All Activities ({activities.length})
              </Link>
            </Button>
          </div>
        )}

        {/* Empty State */}
        {activities.length === 0 && (
          <div className="text-center py-8">
            <Activity className="h-12 w-12 text-royal-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-royal-900 mb-2">No recent activity</h3>
            <p className="text-royal-600">Start learning to see your activity here!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
