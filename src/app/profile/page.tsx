"use client";

import { useState } from "react";
import { useAuthContext } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  BookOpen, 
  GraduationCap,
  Edit,
  Save,
  X
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuthContext();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
    specialization: user?.specialization || '',
    experience: user?.experience || '',
  });

  const handleSave = async () => {
    try {
      await updateUserProfile(formData);
      setIsEditing(false);
      toast({ title: "Profile updated successfully!" });
    } catch (error) {
      toast({ 
        title: "Error updating profile", 
        description: "Please try again.",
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
      specialization: user?.specialization || '',
      experience: user?.experience || '',
    });
    setIsEditing(false);
  };

  const getRoleIcon = () => {
    if (user?.role === 'admin') return <Shield className="h-5 w-5" />;
    if (user?.role === 'instructor') return <BookOpen className="h-5 w-5" />;
    if (user?.role === 'student') return <GraduationCap className="h-5 w-5" />;
    return <User className="h-5 w-5" />;
  };

  const getRoleColor = () => {
    if (user?.role === 'admin') return 'bg-red-100 text-red-700';
    if (user?.role === 'instructor') return 'bg-blue-100 text-blue-700';
    if (user?.role === 'student') return 'bg-green-100 text-green-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20">
                <AvatarImage src={user?.profileImage} />
                <AvatarFallback className="bg-royal-100 text-royal-700 text-2xl">
                  {user?.name?.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-royal-900 font-headline">
                  {user?.name}
                </h1>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className={getRoleColor()}>
                    {getRoleIcon()}
                    <span className="ml-1 capitalize">{user?.role}</span>
                  </Badge>
                </div>
                <p className="text-royal-600 mt-2">{user?.email}</p>
              </div>
            </div>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-royal-600 hover:bg-royal-700 text-white"
            >
              {isEditing ? (
                <>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Personal Information */}
          <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-bold text-royal-900">Personal Information</CardTitle>
              <CardDescription className="text-royal-600">
                Your basic profile details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Full Name</Label>
                {isEditing ? (
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                  />
                ) : (
                  <p className="text-royal-700 p-3 bg-royal-50 rounded-xl">{user?.name}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Email Address</Label>
                <p className="text-royal-700 p-3 bg-royal-50 rounded-xl flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {user?.email}
                </p>
                <p className="text-xs text-royal-500">Email cannot be changed</p>
              </div>

              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Phone Number</Label>
                {isEditing ? (
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                    placeholder="Enter phone number"
                  />
                ) : (
                  <p className="text-royal-700 p-3 bg-royal-50 rounded-xl flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {user?.phone || 'Not provided'}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Bio</Label>
                {isEditing ? (
                  <Textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="min-h-24 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                    placeholder="Tell us about yourself"
                  />
                ) : (
                  <p className="text-royal-700 p-3 bg-royal-50 rounded-xl min-h-24">
                    {user?.bio || 'No bio provided'}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card className="bg-white rounded-2xl shadow-xl border border-royal-100">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-bold text-royal-900">Professional Information</CardTitle>
              <CardDescription className="text-royal-600">
                Your professional details and expertise
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Specialization</Label>
                {isEditing ? (
                  <Input
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                    placeholder="e.g., Full Stack Development"
                  />
                ) : (
                  <p className="text-royal-700 p-3 bg-royal-50 rounded-xl">
                    {user?.specialization || 'Not specified'}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Experience</Label>
                {isEditing ? (
                  <Input
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                    placeholder="e.g., 5 years in web development"
                  />
                ) : (
                  <p className="text-royal-700 p-3 bg-royal-50 rounded-xl">
                    {user?.experience || 'Not specified'}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Account Created</Label>
                <p className="text-royal-700 p-3 bg-royal-50 rounded-xl flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-royal-900 font-semibold">Last Updated</Label>
                <p className="text-royal-700 p-3 bg-royal-50 rounded-xl flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'Unknown'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className="mt-8 flex justify-end gap-4">
            <Button
              onClick={handleCancel}
              variant="outline"
              className="border-royal-200 text-royal-700 hover:bg-royal-50"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-royal-600 hover:bg-royal-700 text-white"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
