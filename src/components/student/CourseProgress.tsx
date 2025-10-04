"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Target, Award, Clock, BookOpen, CheckCircle } from 'lucide-react';

interface CourseProgressData {
  courseId: string;
  courseTitle: string;
  overallProgress: number;
  completedLessons: number;
  totalLessons: number;
  timeSpent: number; // in hours
  lastActivity: string;
  streak: number;
  achievements: string[];
  weeklyGoal: number;
  weeklyProgress: number;
}

export function CourseProgress() {
  // Mock data - in real app, this would come from Firestore
  const progressData: CourseProgressData[] = [
    {
      courseId: '1',
      courseTitle: 'Full Stack Web Development',
      overallProgress: 75,
      completedLessons: 15,
      totalLessons: 20,
      timeSpent: 42,
      lastActivity: '2 hours ago',
      streak: 7,
      achievements: ['First Week Complete', 'Quiz Master', 'Code Warrior'],
      weeklyGoal: 10,
      weeklyProgress: 8
    },
    {
      courseId: '2',
      courseTitle: 'Python for Data Science',
      overallProgress: 45,
      completedLessons: 9,
      totalLessons: 20,
      timeSpent: 28,
      lastActivity: '1 day ago',
      streak: 3,
      achievements: ['Data Explorer'],
      weeklyGoal: 8,
      weeklyProgress: 5
    },
    {
      courseId: '4',
      courseTitle: 'UI/UX Design Fundamentals',
      overallProgress: 20,
      completedLessons: 4,
      totalLessons: 20,
      timeSpent: 12,
      lastActivity: '3 days ago',
      streak: 1,
      achievements: [],
      weeklyGoal: 6,
      weeklyProgress: 2
    }
  ];

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 60) return 'text-blue-600';
    if (progress >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 7) return 'bg-orange-100 text-orange-800';
    if (streak >= 3) return 'bg-green-100 text-green-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-royal-600" />
          Learning Progress
        </CardTitle>
        <CardDescription className="text-royal-600">
          Track your progress across all courses
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {progressData.map((course) => (
          <div key={course.courseId} className="p-4 rounded-xl border border-royal-100 hover:border-royal-200 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-royal-900">{course.courseTitle}</h3>
                <p className="text-sm text-royal-600 mt-1">
                  {course.completedLessons} of {course.totalLessons} lessons completed
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge className={getStreakColor(course.streak)}>
                  🔥 {course.streak} day streak
                </Badge>
              </div>
            </div>

            {/* Overall Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-royal-600 mb-2">
                <span>Overall Progress</span>
                <span className={`font-semibold ${getProgressColor(course.overallProgress)}`}>
                  {course.overallProgress}%
                </span>
              </div>
              <Progress value={course.overallProgress} className="h-3" />
            </div>

            {/* Weekly Goal Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm text-royal-600 mb-2">
                <span>Weekly Goal</span>
                <span className="font-semibold">
                  {course.weeklyProgress} / {course.weeklyGoal} hours
                </span>
              </div>
              <Progress 
                value={(course.weeklyProgress / course.weeklyGoal) * 100} 
                className="h-2" 
              />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center p-3 bg-royal-50 rounded-lg">
                <Clock className="h-5 w-5 text-royal-600 mx-auto mb-1" />
                <p className="text-sm font-semibold text-royal-900">{course.timeSpent}h</p>
                <p className="text-xs text-royal-600">Time Spent</p>
              </div>
              <div className="text-center p-3 bg-royal-50 rounded-lg">
                <BookOpen className="h-5 w-5 text-royal-600 mx-auto mb-1" />
                <p className="text-sm font-semibold text-royal-900">{course.completedLessons}</p>
                <p className="text-xs text-royal-600">Lessons Done</p>
              </div>
              <div className="text-center p-3 bg-royal-50 rounded-lg">
                <Target className="h-5 w-5 text-royal-600 mx-auto mb-1" />
                <p className="text-sm font-semibold text-royal-900">{course.weeklyProgress}/{course.weeklyGoal}</p>
                <p className="text-xs text-royal-600">Weekly Goal</p>
              </div>
              <div className="text-center p-3 bg-royal-50 rounded-lg">
                <Award className="h-5 w-5 text-royal-600 mx-auto mb-1" />
                <p className="text-sm font-semibold text-royal-900">{course.achievements.length}</p>
                <p className="text-xs text-royal-600">Achievements</p>
              </div>
            </div>

            {/* Achievements */}
            {course.achievements.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-royal-900 mb-2">Recent Achievements</h4>
                <div className="flex flex-wrap gap-2">
                  {course.achievements.map((achievement, index) => (
                    <Badge key={index} className="bg-yellow-100 text-yellow-800 border-0">
                      <Award className="h-3 w-3 mr-1" />
                      {achievement}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Last Activity */}
            <div className="flex items-center justify-between text-sm text-royal-500">
              <span>Last activity: {course.lastActivity}</span>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>On track</span>
              </div>
            </div>
          </div>
        ))}

        {/* Overall Stats Summary */}
        <div className="mt-6 p-4 bg-gradient-to-r from-royal-50 to-blue-50 rounded-xl">
          <h4 className="text-lg font-semibold text-royal-900 mb-3">Overall Learning Stats</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-royal-900">
                {progressData.reduce((sum, course) => sum + course.timeSpent, 0)}h
              </p>
              <p className="text-sm text-royal-600">Total Study Time</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-royal-900">
                {progressData.reduce((sum, course) => sum + course.completedLessons, 0)}
              </p>
              <p className="text-sm text-royal-600">Lessons Completed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-royal-900">
                {Math.max(...progressData.map(course => course.streak))}
              </p>
              <p className="text-sm text-royal-600">Best Streak</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-royal-900">
                {progressData.reduce((sum, course) => sum + course.achievements.length, 0)}
              </p>
              <p className="text-sm text-royal-600">Total Achievements</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
