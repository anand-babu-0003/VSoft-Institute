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
import { Testimonial } from "@/lib/types";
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
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export default function TestimonialsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  const testimonialsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "testimonials");
  }, [firestore]);
  const { data: testimonials, isLoading } = useCollection<Testimonial>(testimonialsQuery);

  const handleAdd = () => {
    setEditingTestimonial(null);
    setDialogOpen(true);
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this testimonial?") && firestore) {
        const testimonialRef = doc(firestore, "testimonials", id);
        deleteDocumentNonBlocking(testimonialRef);
        toast({ title: "Testimonial deleted successfully" });
    }
  };

  const onFormSubmit = (values: any) => {
    if (editingTestimonial && firestore) {
      const testimonialRef = doc(firestore, "testimonials", editingTestimonial.id);
      updateDocumentNonBlocking(testimonialRef, values);
      toast({ title: "Testimonial updated successfully" });
    } else {
      if(testimonialsQuery) {
        addDocumentNonBlocking(testimonialsQuery, values);
        toast({ title: "Testimonial added successfully" });
      }
    }
    setDialogOpen(false);
    setEditingTestimonial(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">Testimonial Management</h1>
              <p className="text-royal-600 text-lg mt-2">Manage student testimonials and success stories.</p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  onClick={handleAdd}
                  className="bg-royal-600 hover:bg-royal-700 text-white px-6 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  + Add New Testimonial
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader className="pb-6">
                  <DialogTitle className="text-2xl font-bold text-royal-900">
                    {editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"}
                  </DialogTitle>
                </DialogHeader>
                <TestimonialForm
                  testimonial={editingTestimonial}
                  onSubmit={onFormSubmit}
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
                <p className="text-royal-600 text-sm font-medium">Total Testimonials</p>
                <p className="text-3xl font-bold text-royal-900">{testimonials?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Average Rating</p>
                <p className="text-3xl font-bold text-royal-900">
                  {testimonials?.length ? 
                    (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1) : 
                    '0.0'
                  }
                </p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">5-Star Reviews</p>
                <p className="text-3xl font-bold text-royal-900">
                  {testimonials?.filter(t => t.rating === 5).length || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Student Roles</p>
                <p className="text-3xl font-bold text-royal-900">
                  {new Set(testimonials?.map(t => t.role)).size || 0}
                </p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <Star className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-royal-100 overflow-hidden">
          <div className="p-6 border-b border-royal-100">
            <h2 className="text-2xl font-bold text-royal-900">All Testimonials</h2>
            <p className="text-royal-600 mt-1">Manage student testimonials and success stories</p>
          </div>
          
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
              <p className="text-royal-600 mt-4">Loading testimonials...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-royal-50">
                    <TableHead className="text-royal-900 font-semibold">Photo</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Name</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Role</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Testimonial</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Rating</TableHead>
                    <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testimonials?.map((testimonial, index) => (
                    <TableRow key={testimonial.id} className={index % 2 === 0 ? "bg-white" : "bg-royal-25"}>
                      <TableCell>
                        <Avatar className="h-12 w-12 border-2 border-royal-200">
                          <AvatarImage src={testimonial.photoUrl} alt={testimonial.name} />
                          <AvatarFallback className="bg-royal-100 text-royal-700 font-semibold text-lg">
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell className="font-medium text-royal-900">
                        <p className="font-semibold text-lg">{testimonial.name}</p>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-royal-100 text-royal-700">
                          {testimonial.role}
                        </span>
                      </TableCell>
                      <TableCell className="text-royal-600 max-w-xs">
                        <p className="line-clamp-2 text-sm">{testimonial.text}</p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-royal-700 font-medium text-lg">{testimonial.rating}</span>
                          <Star className="ml-1 h-5 w-5 text-yellow-500 fill-yellow-500"/>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(testimonial)}
                            className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDelete(testimonial.id)}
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
