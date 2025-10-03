"use client";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import type { Enquiry } from "@/lib/types";
import { useMemoFirebase } from "@/firebase/provider";
import { deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function EnquiriesPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const enquiriesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "enquiries");
  }, [firestore]);
  const { data: enquiries, isLoading } = useCollection<Enquiry>(enquiriesQuery);

  const handleDelete = (id: string) => {
    if (firestore) {
      const enquiryRef = doc(firestore, "enquiries", id);
      deleteDocumentNonBlocking(enquiryRef);
      toast({ title: "Enquiry deleted successfully" });
    }
  };


  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Inbox / Enquiries</h2>
      </div>
      {isLoading ? (
        <p>Loading enquiries...</p>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enquiries?.map((enquiry) => (
                <TableRow key={enquiry.id}>
                  <TableCell className="font-medium">{enquiry.name}</TableCell>
                  <TableCell>{enquiry.email}</TableCell>
                  <TableCell><Badge variant="outline">{enquiry.courseId}</Badge></TableCell>
                  <TableCell>{new Date(enquiry.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm">View Message</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Enquiry from: {enquiry.name}</AlertDialogTitle>
                                <AlertDialogDescription asChild>
                                    <div className="space-y-4 pt-4 text-sm">
                                        <p><span className="font-semibold text-foreground">Email:</span> {enquiry.email}</p>
                                        <p><span className="font-semibold text-foreground">Phone:</span> {enquiry.phone || 'N/A'}</p>
                                        <p><span className="font-semibold text-foreground">Course of Interest:</span> {enquiry.courseId}</p>
                                        <p className="font-semibold text-foreground">Message:</p>
                                        <div className="border p-4 rounded-md bg-muted text-muted-foreground">{enquiry.message}</div>
                                    </div>
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Close</AlertDialogCancel>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(enquiry.id)}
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
