"use client";
import { useState, useEffect } from "react";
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
import { CourseForm } from "@/components/admin/CourseForm";
import { useDashboard } from "@/hooks/use-dashboard";
import { BookOpen, Star, Edit, Trash2, Eye } from "lucide-react";

export default function CoursesPage() {
  const { 
    getCourses, 
    createCourse, 
    updateCourse, 
    deleteCourse, 
    loading: serviceLoading 
  } = useDashboard();
  const [courses, setCourses] = useState<Course[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      if (serviceLoading) return;
      
      setLoading(true);
      try {
        const coursesData = await getCourses();
        setCourses(coursesData);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [getCourses, serviceLoading]);

  const handleAddCourse = () => {
    setEditingCourse(null);
    setDialogOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setDialogOpen(true);
  };

  const handleDeleteCourse = async (id: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
      try {
        const success = await deleteCourse(id);
        if (success) {
          // Refresh courses list
          const updatedCourses = await getCourses();
          setCourses(updatedCourses);
        }
      } catch (error) {
        console.error('Error deleting course:', error);
      }
    }
  };

  const onCourseFormSubmit = async (values: any) => {
    try {
      const courseData = { ...values, startDate: new Date(values.startDate).toISOString() };
      if (editingCourse) {
        const success = await updateCourse(editingCourse.id, courseData);
        if (success) {
          // Refresh courses list
          const updatedCourses = await getCourses();
          setCourses(updatedCourses);
        }
      } else {
        const courseId = await createCourse(courseData);
        if (courseId) {
          // Refresh courses list
          const updatedCourses = await getCourses();
          setCourses(updatedCourses);
        }
      }
      setDialogOpen(false);
      setEditingCourse(null);
    } catch (error) {
      console.error('Error saving course:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">Course Management</h1>
              <p className="text-royal-600 text-lg mt-2">Manage your institute's course catalog and offerings.</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={handleAddCourse}
                  className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  + Add New Course
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader className="pb-6">
                  <DialogTitle className="text-2xl font-bold text-royal-900">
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
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Total Courses</p>
                <p className="text-3xl font-bold text-royal-900">{courses?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Categories</p>
                <p className="text-3xl font-bold text-royal-900">
                  {new Set(courses?.map(c => c.category)).size || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Avg. Duration</p>
                <p className="text-3xl font-bold text-royal-900">12w</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Avg. Rating</p>
                <p className="text-3xl font-bold text-royal-900">4.8</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Courses Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-royal-100 overflow-hidden">
          <div className="p-6 border-b border-royal-100">
            <h2 className="text-2xl font-bold text-royal-900">All Courses</h2>
            <p className="text-royal-600 mt-1">Manage and organize your course offerings</p>
          </div>
          
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
              <p className="text-royal-600 mt-4">Loading courses...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-royal-50">
                    <TableHead className="text-royal-900 font-semibold">Course Title</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Category</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Duration</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Price</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Rating</TableHead>
                    <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses?.map((course, index) => (
                    <TableRow key={course.id} className={index % 2 === 0 ? "bg-white" : "bg-royal-25"}>
                      <TableCell className="font-medium text-royal-900">
                        <div>
                          <p className="font-semibold">{course.title}</p>
                          <p className="text-sm text-royal-600 line-clamp-1">{course.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-royal-100 text-royal-700">
                          {course.category}
                        </span>
                      </TableCell>
                      <TableCell className="text-royal-700">{course.duration}</TableCell>
                      <TableCell className="font-semibold text-royal-900">${course.price}</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-royal-700 font-medium">{course.rating}</span>
                          <Star className="ml-1 h-4 w-4 text-yellow-500 fill-yellow-500"/>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditCourse(course)}
                            className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteCourse(course.id)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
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
