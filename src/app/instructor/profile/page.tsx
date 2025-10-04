"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ProfileImageUpload } from '@/components/ui/image-upload-variants';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  BookOpen, 
  Users, 
  Star, 
  Award, 
  Edit, 
  Save, 
  X,
  Camera,
  Shield,
  GraduationCap,
  Clock,
  TrendingUp
} from 'lucide-react';
import { useAuthContext } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export default function InstructorProfilePage() {
  const { user, updateUserProfile } = useAuthContext();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bio: '',
    specialization: '',
    experience: '',
    linkedin: '',
    twitter: '',
    website: '',
    profileImage: '',
  });
  const [loading, setLoading] = useState(false);

  // Mock data for instructor stats
  const [stats] = useState({
    totalCourses: 4,
    totalStudents: 245,
    averageRating: 4.8,
    totalReviews: 156,
    yearsExperience: 5,
    completedProjects: 12,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        bio: user.bio || '',
        specialization: user.specialization || '',
        experience: user.experience || '',
        linkedin: user.socialLinks?.linkedin || '',
        twitter: user.socialLinks?.twitter || '',
        website: user.socialLinks?.website || '',
        profileImage: user.profileImage || '',
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    try {
      await updateUserProfile({
        name: formData.name,
        phone: formData.phone,
        bio: formData.bio,
        specialization: formData.specialization,
        experience: formData.experience,
        socialLinks: {
          linkedin: formData.linkedin,
          twitter: formData.twitter,
          website: formData.website,
        },
      });
      
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully.",
      });
      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        bio: user.bio || '',
        specialization: user.specialization || '',
        experience: user.experience || '',
        linkedin: user.socialLinks?.linkedin || '',
        twitter: user.socialLinks?.twitter || '',
        website: user.socialLinks?.website || '',
      });
    }
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
          <p className="text-royal-600 mt-4">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-royal-50 min-h-full">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-royal-900 font-headline">My Profile</h1>
            <p className="text-royal-600 mt-1">Manage your personal information and teaching profile</p>
          </div>
          <div className="flex gap-3">
            {isEditing ? (
              <>
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  className="border-royal-200 text-royal-700 hover:bg-royal-50"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={loading}
                  className="bg-royal-600 hover:bg-royal-700 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? 'Saving...' : 'Save Changes'}
                </Button>
              </>
            ) : (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-royal-600 hover:bg-royal-700 text-white"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="bg-white shadow-royal-lg border border-royal-100">
              <CardHeader className="text-center pb-6">
                <div className="relative inline-block">
                  <Avatar className="h-32 w-32 mx-auto mb-4">
                    <AvatarImage src={formData.profileImage || user.profileImage} />
                    <AvatarFallback className="bg-royal-100 text-royal-700 text-2xl">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                {isEditing && (
                  <div className="mb-4">
                    <ProfileImageUpload
                      value={formData.profileImage}
                      onChange={(url) => setFormData({ ...formData, profileImage: url })}
                      onRemove={() => setFormData({ ...formData, profileImage: '' })}
                    />
                  </div>
                )}
                
                <CardTitle className="text-2xl font-bold text-royal-900">
                  {isEditing ? (
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="text-center text-2xl font-bold border-royal-200 focus:border-royal-500"
                    />
                  ) : (
                    user.name
                  )}
                </CardTitle>
                <CardDescription className="text-royal-600 text-lg">
                  {isEditing ? (
                    <Input
                      value={formData.specialization}
                      onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                      placeholder="Specialization"
                      className="text-center border-royal-200 focus:border-royal-500"
                    />
                  ) : (
                    user.specialization || 'Instructor'
                  )}
                </CardDescription>
                <Badge className="bg-royal-100 text-royal-700 mt-2">
                  <GraduationCap className="h-4 w-4 mr-1" />
                  {user.role === 'instructor' ? 'Instructor' : 'Admin'}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-royal-600 text-sm mb-2">Member since</p>
                  <p className="font-semibold text-royal-900">
                    {new Date(user.createdAt).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long' 
                    })}
                  </p>
                </div>
                <Separator />
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-royal-700">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  {user.phone && (
                    <div className="flex items-center gap-3 text-royal-700">
                      <Phone className="h-4 w-4" />
                      <span className="text-sm">{user.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 text-royal-700">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">
                      {stats.yearsExperience} years experience
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="bg-white shadow-royal-sm border border-royal-100">
                <CardContent className="p-4 text-center">
                  <BookOpen className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-royal-900">{stats.totalCourses}</p>
                  <p className="text-sm text-royal-600">Courses</p>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-royal-sm border border-royal-100">
                <CardContent className="p-4 text-center">
                  <Users className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-royal-900">{stats.totalStudents}</p>
                  <p className="text-sm text-royal-600">Students</p>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-royal-sm border border-royal-100">
                <CardContent className="p-4 text-center">
                  <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-royal-900">{stats.averageRating}</p>
                  <p className="text-sm text-royal-600">Rating</p>
                </CardContent>
              </Card>
              <Card className="bg-white shadow-royal-sm border border-royal-100">
                <CardContent className="p-4 text-center">
                  <Award className="h-8 w-8 text-royal-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-royal-900">{stats.completedProjects}</p>
                  <p className="text-sm text-royal-600">Projects</p>
                </CardContent>
              </Card>
            </div>

            {/* Bio Section */}
            <Card className="bg-white shadow-royal-lg border border-royal-100">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-royal-900">About Me</CardTitle>
                <CardDescription>Tell students about your background and expertise</CardDescription>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full min-h-32 p-3 border-2 border-royal-200 focus:border-royal-500 rounded-xl resize-none"
                    placeholder="Write a brief description of your background, expertise, and teaching philosophy..."
                  />
                ) : (
                  <p className="text-royal-700 leading-relaxed">
                    {user.bio || 'No bio available. Click "Edit Profile" to add information about yourself.'}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Experience Section */}
            <Card className="bg-white shadow-royal-lg border border-royal-100">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-royal-900">Experience & Expertise</CardTitle>
                <CardDescription>Your professional background and specializations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-royal-900 font-semibold">Years of Experience</Label>
                  {isEditing ? (
                    <Input
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      placeholder="e.g., 5 years in web development"
                      className="mt-1 border-royal-200 focus:border-royal-500"
                    />
                  ) : (
                    <p className="text-royal-700 mt-1">
                      {user.experience || 'Not specified'}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="text-royal-900 font-semibold">Specialization</Label>
                  {isEditing ? (
                    <Input
                      value={formData.specialization}
                      onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                      placeholder="e.g., Full Stack Development, Data Science"
                      className="mt-1 border-royal-200 focus:border-royal-500"
                    />
                  ) : (
                    <p className="text-royal-700 mt-1">
                      {user.specialization || 'Not specified'}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="bg-white shadow-royal-lg border border-royal-100">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-royal-900">Contact Information</CardTitle>
                <CardDescription>Your contact details and social links</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-royal-900 font-semibold">Phone Number</Label>
                    {isEditing ? (
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 123-4567"
                        className="mt-1 border-royal-200 focus:border-royal-500"
                      />
                    ) : (
                      <p className="text-royal-700 mt-1">
                        {user.phone || 'Not provided'}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="text-royal-900 font-semibold">Email Address</Label>
                    <p className="text-royal-700 mt-1">{user.email}</p>
                    <p className="text-xs text-royal-500">Email cannot be changed</p>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-semibold text-royal-900">Social Links</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-royal-900 font-semibold">LinkedIn</Label>
                      {isEditing ? (
                        <Input
                          value={formData.linkedin}
                          onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                          placeholder="https://linkedin.com/in/yourprofile"
                          className="mt-1 border-royal-200 focus:border-royal-500"
                        />
                      ) : (
                        <p className="text-royal-700 mt-1">
                          {user.socialLinks?.linkedin || 'Not provided'}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label className="text-royal-900 font-semibold">Twitter</Label>
                      {isEditing ? (
                        <Input
                          value={formData.twitter}
                          onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                          placeholder="https://twitter.com/yourhandle"
                          className="mt-1 border-royal-200 focus:border-royal-500"
                        />
                      ) : (
                        <p className="text-royal-700 mt-1">
                          {user.socialLinks?.twitter || 'Not provided'}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-royal-900 font-semibold">Website</Label>
                      {isEditing ? (
                        <Input
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          placeholder="https://yourwebsite.com"
                          className="mt-1 border-royal-200 focus:border-royal-500"
                        />
                      ) : (
                        <p className="text-royal-700 mt-1">
                          {user.socialLinks?.website || 'Not provided'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
