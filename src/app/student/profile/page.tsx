"use client";

import { useState } from 'react';
import { useAuthContext } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProfileImageUpload } from '@/components/ui/image-upload-variants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Mail, Phone, MapPin, Calendar, Award, BookOpen, Clock, Edit, Save, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function StudentProfilePage() {
  const { user, updateUserProfile } = useAuthContext();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
    profileImage: user?.profileImage || '',
  });

  const handleSave = async () => {
    try {
      await updateUserProfile(formData);
      setIsEditing(false);
      toast({ title: "Profile updated successfully" });
    } catch (error) {
      toast({ 
        title: "Failed to update profile", 
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      profileImage: user?.profileImage || '',
    });
    setIsEditing(false);
  };

  // Mock data - in real app, this would come from Firestore
  const stats = {
    enrolledCourses: 4,
    completedCourses: 2,
    totalStudyHours: 127,
    certificates: 2,
    currentStreak: 7,
    longestStreak: 15,
    averageGrade: 87.5
  };

  const achievements = [
    { id: '1', title: 'First Week Complete', description: 'Completed your first week of learning', date: '2024-01-08', icon: '🎯' },
    { id: '2', title: 'Quiz Master', description: 'Scored 100% on 5 consecutive quizzes', date: '2024-01-12', icon: '🧠' },
    { id: '3', title: 'Code Warrior', description: 'Completed 10 coding exercises in a row', date: '2024-01-15', icon: '⚔️' },
    { id: '4', title: 'Early Bird', description: 'Submitted 5 assignments before the deadline', date: '2024-01-18', icon: '🐦' }
  ];

  const recentActivity = [
    { id: '1', action: 'Completed lesson', course: 'Full Stack Web Development', time: '2 hours ago' },
    { id: '2', action: 'Submitted assignment', course: 'Python for Data Science', time: '1 day ago' },
    { id: '3', action: 'Earned certificate', course: 'AWS Cloud Architecture', time: '3 days ago' },
    { id: '4', action: 'Joined discussion', course: 'UI/UX Design Fundamentals', time: '1 week ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="flex-1 space-y-8 p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">
                My Profile
              </h1>
              <p className="text-royal-600 text-lg mt-2">
                Manage your account and track your learning progress
              </p>
            </div>
            <div className="flex items-center gap-4">
              {isEditing ? (
                <div className="flex gap-2">
                  <Button onClick={handleSave} className="bg-royal-600 hover:bg-royal-700 text-white">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button onClick={handleCancel} variant="outline" className="border-royal-200 text-royal-700 hover:bg-royal-50">
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button onClick={() => setIsEditing(true)} className="bg-royal-600 hover:bg-royal-700 text-white">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Information */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                  <User className="h-6 w-6 text-royal-600" />
                  Basic Information
                </CardTitle>
                <CardDescription className="text-royal-600">
                  Your personal details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Picture */}
                <div className="space-y-4">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={formData.profileImage || user?.profileImage} />
                      <AvatarFallback className="bg-royal-100 text-royal-700 text-2xl">
                        {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xl font-semibold text-royal-900">{user?.name || 'Student'}</h3>
                      <p className="text-royal-600">{user?.email || 'student@example.com'}</p>
                      <Badge className="bg-royal-100 text-royal-800 mt-2">Student</Badge>
                    </div>
                  </div>
                  
                  {isEditing && (
                    <ProfileImageUpload
                      value={formData.profileImage}
                      onChange={(url) => setFormData({ ...formData, profileImage: url })}
                      onRemove={() => setFormData({ ...formData, profileImage: '' })}
                    />
                  )}
                </div>

                {/* Form Fields */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-royal-900 font-semibold">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                      className="border-royal-200 focus:border-royal-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-royal-900 font-semibold">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={!isEditing}
                      className="border-royal-200 focus:border-royal-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-royal-900 font-semibold">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={!isEditing}
                      className="border-royal-200 focus:border-royal-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-royal-900 font-semibold">Bio</Label>
                    <Textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      disabled={!isEditing}
                      className="border-royal-200 focus:border-royal-500"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Learning Statistics */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-royal-900 flex items-center gap-2">
                  <Award className="h-6 w-6 text-royal-600" />
                  Learning Statistics
                </CardTitle>
                <CardDescription className="text-royal-600">
                  Your learning progress and achievements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  <div className="text-center p-4 bg-royal-50 rounded-lg">
                    <BookOpen className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-royal-900">{stats.enrolledCourses}</p>
                    <p className="text-sm text-royal-600">Enrolled Courses</p>
                  </div>
                  <div className="text-center p-4 bg-royal-50 rounded-lg">
                    <Award className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-royal-900">{stats.completedCourses}</p>
                    <p className="text-sm text-royal-600">Completed</p>
                  </div>
                  <div className="text-center p-4 bg-royal-50 rounded-lg">
                    <Clock className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-royal-900">{stats.totalStudyHours}h</p>
                    <p className="text-sm text-royal-600">Study Hours</p>
                  </div>
                  <div className="text-center p-4 bg-royal-50 rounded-lg">
                    <Award className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-royal-900">{stats.certificates}</p>
                    <p className="text-sm text-royal-600">Certificates</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Achievements */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-royal-900 flex items-center gap-2">
                  <Award className="h-5 w-5 text-royal-600" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-3 p-3 bg-royal-50 rounded-lg">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-royal-900">{achievement.title}</h4>
                      <p className="text-sm text-royal-600">{achievement.description}</p>
                      <p className="text-xs text-royal-500">{achievement.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-royal-900 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-royal-600" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3 p-3 border border-royal-100 rounded-lg">
                    <div className="w-2 h-2 bg-royal-600 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-royal-900">{activity.action}</p>
                      <p className="text-xs text-royal-600">{activity.course}</p>
                      <p className="text-xs text-royal-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
