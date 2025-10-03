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
import { Course } from "@/lib/types";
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
import { CourseForm } from "@/components/admin/CourseForm";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";

export default function CoursesPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const coursesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "courses");
  }, [firestore]);
  const { data: courses, isLoading } = useCollection<Course>(coursesQuery);

  const handleAddCourse = () => {
    setEditingCourse(null);
    setDialogOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setDialogOpen(true);
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm("Are you sure you want to delete this course?") && firestore) {
        const courseRef = doc(firestore, "courses", id);
        deleteDocumentNonBlocking(courseRef);
        toast({ title: "Course deleted successfully" });
    }
  };

  const onCourseFormSubmit = (values: any) => {
    const courseData = { ...values, startDate: new Date(values.startDate).toISOString() };
    if (editingCourse && firestore) {
      const courseRef = doc(firestore, "courses", editingCourse.id);
      updateDocumentNonBlocking(courseRef, courseData);
      toast({ title: "Course updated successfully" });
    } else {
      if(coursesQuery) {
        addDocumentNonBlocking(coursesQuery, courseData);
        toast({ title: "Course added successfully" });
      }
    }
    setDialogOpen(false);
    setEditingCourse(null);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Courses</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddCourse}>Add Course</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>
                {editingCourse ? "Edit Course" : "Add New Course"}
              </DialogTitle>
            </DialogHeader>
            <CourseForm
              course={editingCourse as Course | null}
              onSubmit={onCourseFormSubmit}
            />
          </DialogContent>
        </Dialog>
      </div>
      {isLoading ? (
        <p>Loading courses...</p>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses?.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>{course.title}</TableCell>
                  <TableCell>{course.category}</TableCell>
                  <TableCell>{course.duration}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditCourse(course)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteCourse(course.id)}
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
