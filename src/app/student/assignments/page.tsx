"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, FileText, AlertTriangle, CheckCircle, ExternalLink, Filter, Search } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function StudentAssignmentsPage() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted' | 'overdue'>('all');

  // Mock data - in real app, this would come from Firestore
  const assignments = [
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
      estimatedTime: '8-10 hours',
      instructions: 'Create a todo app with CRUD operations using React hooks',
      attachments: ['project-rubric.pdf', 'sample-code.zip']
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
      estimatedTime: '1-2 hours',
      instructions: 'Complete the online quiz covering data manipulation techniques',
      attachments: ['quiz-guidelines.pdf']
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
      estimatedTime: '6-8 hours',
      instructions: 'Design a complete design system with components and guidelines',
      attachments: ['design-templates.sketch', 'brand-guidelines.pdf']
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
      estimatedTime: '3 hours',
      instructions: 'Complete the comprehensive exam covering AWS services and architecture patterns',
      attachments: ['exam-guidelines.pdf', 'study-materials.zip']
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
      estimatedTime: '4-6 hours',
      instructions: 'Integrate at least 3 external APIs into your React application',
      attachments: ['api-documentation.pdf']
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

  const filteredAssignments = assignments.filter(assignment => {
    if (filter === 'all') return true;
    return assignment.status === filter;
  });

  const filterOptions = [
    { value: 'all', label: 'All Assignments', count: assignments.length },
    { value: 'pending', label: 'Pending', count: assignments.filter(a => a.status === 'pending').length },
    { value: 'submitted', label: 'Submitted', count: assignments.filter(a => a.status === 'submitted').length },
    { value: 'overdue', label: 'Overdue', count: assignments.filter(a => a.status === 'overdue').length }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="flex-1 space-y-8 p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">
                Assignments
              </h1>
              <p className="text-royal-600 text-lg mt-2">
                Manage your assignments and track deadlines
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button className="bg-royal-600 hover:bg-royal-700 text-white">
                Submit Assignment
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-royal-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-royal-400" />
              <Input
                placeholder="Search assignments..."
                className="pl-10 border-royal-200 focus:border-royal-500"
              />
            </div>
            <div className="flex gap-2">
              {filterOptions.map((option) => (
                <Button
                  key={option.value}
                  variant={filter === option.value ? "default" : "outline"}
                  onClick={() => setFilter(option.value as any)}
                  className={filter === option.value ? "bg-royal-600 text-white" : "border-royal-200 text-royal-700 hover:bg-royal-50"}
                >
                  {option.label} ({option.count})
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Assignments List */}
        <div className="space-y-6">
          {filteredAssignments.map((assignment) => {
            const daysUntilDue = getDaysUntilDue(assignment.dueDate);
            const isOverdue = assignment.status === 'overdue' || (daysUntilDue < 0 && assignment.status !== 'submitted');
            
            return (
              <Card 
                key={assignment.id} 
                className={`shadow-lg border-0 transition-all duration-200 hover:shadow-xl ${
                  isOverdue 
                    ? 'border-l-4 border-l-red-500 bg-red-50' 
                    : assignment.status === 'submitted'
                    ? 'border-l-4 border-l-green-500 bg-green-50'
                    : 'hover:border-royal-200'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${
                        isOverdue ? 'bg-red-100' : 
                        assignment.status === 'submitted' ? 'bg-green-100' : 
                        'bg-royal-100'
                      }`}>
                        {getTypeIcon(assignment.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-royal-900 mb-2">{assignment.title}</h3>
                        <p className="text-royal-600 mb-2">{assignment.course}</p>
                        <p className="text-royal-700 mb-3">{assignment.description}</p>
                        <p className="text-sm text-royal-600">
                          <strong>Instructions:</strong> {assignment.instructions}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex gap-2">
                        <Badge className={`${getPriorityColor(assignment.priority)} border-0`}>
                          {assignment.priority}
                        </Badge>
                        <Badge className={`${getStatusColor(assignment.status)} border-0`}>
                          {assignment.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-royal-600">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {assignment.dueDate} at {assignment.dueTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-royal-600">
                      <Clock className="h-4 w-4" />
                      <span>Est. Time: {assignment.estimatedTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-royal-600">
                      <span className="font-semibold">{assignment.points} points</span>
                    </div>
                  </div>

                  {/* Attachments */}
                  {assignment.attachments && assignment.attachments.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-royal-900 mb-2">Attachments:</h4>
                      <div className="flex flex-wrap gap-2">
                        {assignment.attachments.map((attachment, index) => (
                          <Badge key={index} variant="outline" className="border-royal-200 text-royal-700">
                            {attachment}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-royal-200">
                    <div className="flex items-center gap-4">
                      {isOverdue ? (
                        <div className="flex items-center gap-1 text-red-600 text-sm font-semibold">
                          <AlertTriangle className="h-4 w-4" />
                          Overdue
                        </div>
                      ) : assignment.status === 'submitted' ? (
                        <div className="flex items-center gap-1 text-green-600 text-sm font-semibold">
                          <CheckCircle className="h-4 w-4" />
                          Submitted
                        </div>
                      ) : (
                        <div className={`text-sm font-semibold ${getUrgencyColor(daysUntilDue, assignment.status)}`}>
                          {daysUntilDue === 0 ? 'Due today' : 
                           daysUntilDue === 1 ? 'Due tomorrow' : 
                           daysUntilDue > 0 ? `${daysUntilDue} days left` : 
                           'Overdue'}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {assignment.status !== 'submitted' && (
                        <Button className="bg-royal-600 hover:bg-royal-700 text-white">
                          {isOverdue ? 'Submit Now' : 'View Details'}
                        </Button>
                      )}
                      <Button variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Open
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAssignments.length === 0 && (
          <div className="text-center py-16">
            <FileText className="h-16 w-16 text-royal-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-royal-900 mb-4">No assignments found</h3>
            <p className="text-royal-600 mb-8 max-w-md mx-auto">
              {filter === 'all' 
                ? "You don't have any assignments yet. Check back later!" 
                : `No ${filter} assignments found. Try a different filter.`
              }
            </p>
            {filter !== 'all' && (
              <Button onClick={() => setFilter('all')} className="bg-royal-600 hover:bg-royal-700 text-white">
                View All Assignments
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
