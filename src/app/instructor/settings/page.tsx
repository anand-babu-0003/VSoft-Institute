"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Settings, User, Bell, Shield, Globe, Save, Camera } from 'lucide-react';

export default function InstructorSettingsPage() {
  const [profile, setProfile] = useState({
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@vsoftinstitute.com',
    bio: 'Senior Software Engineer with 10+ years of experience in web development and data science.',
    specialization: 'Full Stack Development, Data Science',
    experience: '10+ years',
    education: 'PhD in Computer Science, Stanford University',
    website: 'https://sarahjohnson.dev',
    linkedin: 'https://linkedin.com/in/sarahjohnson',
    twitter: 'https://twitter.com/sarahjohnson'
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    studentMessages: true,
    courseUpdates: true,
    systemAlerts: false,
    weeklyReports: true
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showEmail: true,
    showPhone: false,
    allowMessages: true
  });

  const handleSave = () => {
    // In real app, this would save to Firestore
    console.log('Saving settings...', { profile, notifications, privacy });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-royal-900">Settings</h1>
          <p className="text-royal-600 mt-2">Manage your instructor profile and preferences</p>
        </div>
        <Button onClick={handleSave} className="bg-royal-600 hover:bg-royal-700">
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Profile Settings */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-royal-600" />
            Profile Information
          </CardTitle>
          <CardDescription>Update your instructor profile details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Profile Picture */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-royal-100 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-royal-600" />
            </div>
            <div>
              <Button variant="outline" size="sm">
                <Camera className="h-4 w-4 mr-2" />
                Change Photo
              </Button>
              <p className="text-xs text-royal-500 mt-1">JPG, PNG up to 2MB</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="specialization">Specialization</Label>
              <Input
                id="specialization"
                value={profile.specialization}
                onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="experience">Experience</Label>
              <Input
                id="experience"
                value={profile.experience}
                onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="education">Education</Label>
            <Input
              id="education"
              value={profile.education}
              onChange={(e) => setProfile({ ...profile, education: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={profile.website}
                onChange={(e) => setProfile({ ...profile, website: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input
                id="linkedin"
                value={profile.linkedin}
                onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="twitter">Twitter</Label>
              <Input
                id="twitter"
                value={profile.twitter}
                onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-royal-600" />
            Notification Preferences
          </CardTitle>
          <CardDescription>Choose how you want to be notified</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="emailNotifications">Email Notifications</Label>
              <p className="text-sm text-royal-600">Receive notifications via email</p>
            </div>
            <Switch
              id="emailNotifications"
              checked={notifications.emailNotifications}
              onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="studentMessages">Student Messages</Label>
              <p className="text-sm text-royal-600">Get notified when students send messages</p>
            </div>
            <Switch
              id="studentMessages"
              checked={notifications.studentMessages}
              onCheckedChange={(checked) => setNotifications({ ...notifications, studentMessages: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="courseUpdates">Course Updates</Label>
              <p className="text-sm text-royal-600">Notifications about course changes and updates</p>
            </div>
            <Switch
              id="courseUpdates"
              checked={notifications.courseUpdates}
              onCheckedChange={(checked) => setNotifications({ ...notifications, courseUpdates: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="systemAlerts">System Alerts</Label>
              <p className="text-sm text-royal-600">Important system notifications</p>
            </div>
            <Switch
              id="systemAlerts"
              checked={notifications.systemAlerts}
              onCheckedChange={(checked) => setNotifications({ ...notifications, systemAlerts: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="weeklyReports">Weekly Reports</Label>
              <p className="text-sm text-royal-600">Receive weekly performance reports</p>
            </div>
            <Switch
              id="weeklyReports"
              checked={notifications.weeklyReports}
              onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReports: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-royal-600" />
            Privacy Settings
          </CardTitle>
          <CardDescription>Control your profile visibility and privacy</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="profileVisibility">Profile Visibility</Label>
              <p className="text-sm text-royal-600">Who can see your instructor profile</p>
            </div>
            <select
              id="profileVisibility"
              value={privacy.profileVisibility}
              onChange={(e) => setPrivacy({ ...privacy, profileVisibility: e.target.value })}
              className="rounded-md border border-royal-200 px-3 py-2 text-sm"
            >
              <option value="public">Public</option>
              <option value="students">Students Only</option>
              <option value="private">Private</option>
            </select>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="showEmail">Show Email</Label>
              <p className="text-sm text-royal-600">Display email address on profile</p>
            </div>
            <Switch
              id="showEmail"
              checked={privacy.showEmail}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, showEmail: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="showPhone">Show Phone</Label>
              <p className="text-sm text-royal-600">Display phone number on profile</p>
            </div>
            <Switch
              id="showPhone"
              checked={privacy.showPhone}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, showPhone: checked })}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="allowMessages">Allow Messages</Label>
              <p className="text-sm text-royal-600">Let students send you direct messages</p>
            </div>
            <Switch
              id="allowMessages"
              checked={privacy.allowMessages}
              onCheckedChange={(checked) => setPrivacy({ ...privacy, allowMessages: checked })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
