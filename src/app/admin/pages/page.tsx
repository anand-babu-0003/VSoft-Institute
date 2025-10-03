"use client";
import { useMemo, useState } from "react";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";
import { PageContentForm } from "@/components/admin/PageContentForm";
import type { PageContent } from "@/lib/types";

export default function PagesPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<PageContent | null>(null);

  const pagesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "pages");
  }, [firestore]);
  const { data: pages, isLoading } = useCollection<PageContent>(pagesQuery);

  const handleEditPage = (page: PageContent) => {
    setEditingPage(page);
    setDialogOpen(true);
  };

  const onFormSubmit = (values: any) => {
    if (editingPage && firestore) {
      const pageRef = doc(firestore, "pages", editingPage.id);
      updateDocumentNonBlocking(pageRef, values);
      toast({ title: "Page content updated successfully" });
    }
    setDialogOpen(false);
    setEditingPage(null);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Page Content</h2>
      </div>
       <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[800px]">
          <DialogHeader>
            <DialogTitle>
              {editingPage ? `Editing: ${editingPage.title}` : "Edit Page Content"}
            </DialogTitle>
          </DialogHeader>
          <PageContentForm
            page={editingPage}
            onSubmit={onFormSubmit}
          />
        </DialogContent>
      </Dialog>
      {isLoading ? (
        <p>Loading page content...</p>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Page</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pages?.map((page) => (
                <TableRow key={page.id}>
                  <TableCell className="font-medium capitalize">{page.pageId}</TableCell>
                  <TableCell>{page.title}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditPage(page)}
                      >
                        Edit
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
