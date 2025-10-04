"use client";
import { useState } from "react";
import { collection, doc } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useCollection } from "@/firebase/firestore/use-collection";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Instructor } from "@/lib/types";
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
import { InstructorForm } from "@/components/admin/InstructorForm";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Users } from "lucide-react";

export default function InstructorsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(null);

  const instructorsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "instructors");
  }, [firestore]);
  const { data: instructors, isLoading } = useCollection<Instructor>(instructorsQuery);

  const handleAdd = () => {
    setEditingInstructor(null);
    setDialogOpen(true);
  };

  const handleEdit = (instructor: Instructor) => {
    setEditingInstructor(instructor);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this instructor?") && firestore) {
        const instructorRef = doc(firestore, "instructors", id);
        deleteDocumentNonBlocking(instructorRef);
        toast({ title: "Instructor deleted successfully" });
    }
  };

  const onFormSubmit = (values: any) => {
    if (editingInstructor && firestore) {
      const instructorRef = doc(firestore, "instructors", editingInstructor.id);
      updateDocumentNonBlocking(instructorRef, values);
      toast({ title: "Instructor updated successfully" });
    } else {
      if(instructorsQuery) {
        addDocumentNonBlocking(instructorsQuery, values);
        toast({ title: "Instructor added successfully" });
      }
    }
    setDialogOpen(false);
    setEditingInstructor(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">Instructor Management</h1>
              <p className="text-royal-600 text-lg mt-2">Manage your teaching staff and instructor profiles.</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={handleAdd}
                  className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  + Add New Instructor
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader className="pb-6">
                  <DialogTitle className="text-2xl font-bold text-royal-900">
                    {editingInstructor ? "Edit Instructor" : "Add New Instructor"}
                  </DialogTitle>
                </DialogHeader>
                <InstructorForm
                  instructor={editingInstructor}
                  onSubmit={onFormSubmit}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Total Instructors</p>
                <p className="text-3xl font-bold text-royal-900">{instructors?.length || 0}</p>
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
                  {new Set(instructors?.map(i => i.specialization)).size || 0}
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
                <p className="text-royal-600 text-sm font-medium">Active Staff</p>
                <p className="text-3xl font-bold text-royal-900">{instructors?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Instructors Grid */}
        <div className="bg-white rounded-2xl shadow-xl border border-royal-100 overflow-hidden">
          <div className="p-6 border-b border-royal-100">
            <h2 className="text-2xl font-bold text-royal-900">All Instructors</h2>
            <p className="text-royal-600 mt-1">Manage your teaching staff and their profiles</p>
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
                    <TableHead className="text-royal-900 font-semibold">Photo</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Name</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Specialization</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Bio</TableHead>
                    <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {instructors?.map((instructor, index) => (
                    <TableRow key={instructor.id} className={index % 2 === 0 ? "bg-white" : "bg-royal-25"}>
                      <TableCell>
                        <Avatar className="h-12 w-12 border-2 border-royal-200">
                          <AvatarImage src={instructor.photoUrl} alt={instructor.name} />
                          <AvatarFallback className="bg-royal-100 text-royal-700 font-semibold text-lg">
                            {instructor.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell className="font-medium text-royal-900">
                        <p className="font-semibold text-lg">{instructor.name}</p>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-royal-100 text-royal-700">
                          {instructor.specialization}
                        </span>
                      </TableCell>
                      <TableCell className="text-royal-600 max-w-xs">
                        <p className="line-clamp-2 text-sm">{instructor.bio}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(instructor)}
                            className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(instructor.id)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            Delete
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
      </div>
    </div>
  );
}
