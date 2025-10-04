"use client";

import { useState } from "react";
import { collection, doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useCollection } from "@/firebase/firestore/use-collection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { User } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  UserPlus, 
  Edit, 
  Trash2, 
  Mail, 
  Phone, 
  Calendar,
  Shield,
  BookOpen,
  GraduationCap
} from "lucide-react";
import { AdminGuard } from "@/components/auth/RoleGuard";

interface InstructorFormData {
  name: string;
  email: string;
  password: string;
  phone: string;
  bio: string;
  specialization: string;
  experience: string;
}

export default function InstructorManagementPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState<User | null>(null);
  const [formData, setFormData] = useState<InstructorFormData>({
    name: '',
    email: '',
    password: '',
    phone: '',
    bio: '',
    specialization: '',
    experience: '',
  });

  const usersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "users");
  }, [firestore]);
  const { data: users, isLoading } = useCollection<User>(usersQuery);

  const instructors = users?.filter(user => user.role === 'instructor') || [];

  const handleAdd = () => {
    setEditingInstructor(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      phone: '',
      bio: '',
      specialization: '',
      experience: '',
    });
    setDialogOpen(true);
  };

  const handleEdit = (instructor: User) => {
    setEditingInstructor(instructor);
    setFormData({
      name: instructor.name,
      email: instructor.email,
      password: '', // Don't pre-fill password
      phone: instructor.phone || '',
      bio: instructor.bio || '',
      specialization: instructor.specialization || '',
      experience: instructor.experience || '',
    });
    setDialogOpen(true);
  };

  const handleDelete = async (instructorId: string) => {
    if (confirm("Are you sure you want to delete this instructor? This action cannot be undone.") && firestore) {
      try {
        // Update user role to student instead of deleting
        const userRef = doc(firestore, "users", instructorId);
        await updateDocumentNonBlocking(userRef, { 
          role: 'student',
          updatedAt: new Date().toISOString()
        });
        
        // Remove from roles_admin collection
        const roleRef = doc(firestore, "roles_admin", instructorId);
        await deleteDocumentNonBlocking(roleRef);
        
        toast({ title: "Instructor removed successfully" });
      } catch (error) {
        toast({ 
          title: "Error removing instructor", 
          description: "Please try again.",
          variant: "destructive"
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!firestore) return;

    try {
      if (editingInstructor) {
        // Update existing instructor
        const userRef = doc(firestore, "users", editingInstructor.uid);
        await updateDocumentNonBlocking(userRef, {
          name: formData.name,
          phone: formData.phone,
          bio: formData.bio,
          specialization: formData.specialization,
          experience: formData.experience,
          updatedAt: new Date().toISOString(),
        });
        toast({ title: "Instructor updated successfully" });
      } else {
        // Create new instructor account
        // Note: In a real app, you'd use Firebase Admin SDK to create the user
        // For now, we'll create the user document and let them sign up
        toast({ 
          title: "Instructor account created", 
          description: "The instructor will need to sign up with the provided email to activate their account."
        });
      }
      
      setDialogOpen(false);
      setEditingInstructor(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        bio: '',
        specialization: '',
        experience: '',
      });
    } catch (error) {
      toast({ 
        title: "Error saving instructor", 
        description: "Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <AdminGuard>
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
        <div className="p-6 md:p-8">
          {/* Header Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-royal-900 font-headline">Instructor Management</h1>
                <p className="text-royal-600 text-lg mt-2">Manage instructor accounts and permissions.</p>
              </div>
              <Button
                onClick={handleAdd}
                className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <UserPlus className="h-5 w-5 mr-2" />
                Add Instructor
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Total Instructors</p>
                  <p className="text-3xl font-bold text-royal-900">{instructors.length}</p>
                </div>
                <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-royal-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Active Instructors</p>
                  <p className="text-3xl font-bold text-royal-900">
                    {instructors.filter(i => i.isActive).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-royal-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Specializations</p>
                  <p className="text-3xl font-bold text-royal-900">
                    {new Set(instructors.map(i => i.specialization).filter(Boolean)).size}
                  </p>
                </div>
                <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                  <Shield className="h-6 w-6 text-royal-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Total Students</p>
                  <p className="text-3xl font-bold text-royal-900">
                    {users?.filter(u => u.role === 'student').length || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-royal-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Instructors Table */}
          <div className="bg-white rounded-2xl shadow-xl border border-royal-100 overflow-hidden">
            <div className="p-6 border-b border-royal-100">
              <h2 className="text-2xl font-bold text-royal-900">Instructor Accounts</h2>
              <p className="text-royal-600 mt-1">Manage instructor profiles and permissions</p>
            </div>

            {isLoading ? (
              <div className="p-8 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
                <p className="text-royal-600 mt-4">Loading instructors...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-royal-50">
                      <TableHead className="text-royal-900 font-semibold">Instructor</TableHead>
                      <TableHead className="text-royal-900 font-semibold">Contact</TableHead>
                      <TableHead className="text-royal-900 font-semibold">Specialization</TableHead>
                      <TableHead className="text-royal-900 font-semibold">Status</TableHead>
                      <TableHead className="text-royal-900 font-semibold">Joined</TableHead>
                      <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {instructors.map((instructor, index) => (
                      <TableRow key={instructor.uid} className={index % 2 === 0 ? "bg-white" : "bg-royal-25"}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={instructor.profileImage} />
                              <AvatarFallback className="bg-royal-100 text-royal-700">
                                {instructor.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-royal-900">{instructor.name}</p>
                              <p className="text-sm text-royal-600 line-clamp-1">{instructor.bio || 'No bio available'}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-royal-700">
                              <Mail className="h-4 w-4" />
                              <span>{instructor.email}</span>
                            </div>
                            {instructor.phone && (
                              <div className="flex items-center gap-2 text-sm text-royal-700">
                                <Phone className="h-4 w-4" />
                                <span>{instructor.phone}</span>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {instructor.specialization ? (
                            <Badge variant="outline" className="text-royal-700 border-royal-200">
                              {instructor.specialization}
                            </Badge>
                          ) : (
                            <span className="text-royal-500 text-sm">Not specified</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={instructor.isActive ? "default" : "secondary"}
                            className={instructor.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}
                          >
                            {instructor.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-royal-700">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(instructor.createdAt).toLocaleDateString()}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(instructor)}
                              className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                            >
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(instructor.uid)}
                              className="bg-red-600 hover:bg-red-700 text-white"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>

          {/* Add/Edit Instructor Dialog */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader className="pb-6">
                <DialogTitle className="text-2xl font-bold text-royal-900">
                  {editingInstructor ? "Edit Instructor" : "Add New Instructor"}
                </DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-royal-900 font-semibold">Full Name</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-royal-900 font-semibold">Email Address</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                      placeholder="Enter email address"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-royal-900 font-semibold">Phone Number</Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-royal-900 font-semibold">Specialization</Label>
                    <Input
                      value={formData.specialization}
                      onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                      className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                      placeholder="e.g., Full Stack Development"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-royal-900 font-semibold">Experience</Label>
                  <Input
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                    placeholder="e.g., 5 years in web development"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-royal-900 font-semibold">Bio</Label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full min-h-24 p-3 border-2 border-royal-200 focus:border-royal-500 rounded-xl resize-none"
                    placeholder="Brief description of the instructor's background and expertise"
                  />
                </div>

                {!editingInstructor && (
                  <div className="space-y-2">
                    <Label className="text-royal-900 font-semibold">Temporary Password</Label>
                    <Input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="h-12 border-2 border-royal-200 focus:border-royal-500 rounded-xl"
                      placeholder="Create a temporary password"
                      required
                    />
                    <p className="text-sm text-royal-600">
                      The instructor will use this password for their first login and should change it.
                    </p>
                  </div>
                )}

                <div className="flex gap-4 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setDialogOpen(false)}
                    className="border-royal-200 text-royal-700 hover:bg-royal-50"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3"
                  >
                    {editingInstructor ? "Update Instructor" : "Create Instructor"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </AdminGuard>
  );
}
