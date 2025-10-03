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
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Instructors</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAdd}>Add Instructor</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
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
      {isLoading ? (
        <p>Loading instructors...</p>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Photo</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {instructors?.map((instructor) => (
                <TableRow key={instructor.id}>
                  <TableCell>
                    <Avatar>
                      <AvatarImage src={instructor.photoUrl} alt={instructor.name} />
                      <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell>{instructor.name}</TableCell>
                  <TableCell>{instructor.specialization}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(instructor)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(instructor.id)}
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
  );
}
