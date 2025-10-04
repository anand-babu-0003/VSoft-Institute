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
import { FileText } from "lucide-react";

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
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-royal-900 font-headline">Page Content Management</h1>
            <p className="text-royal-600 text-lg mt-2">Manage static page content and information across your website.</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Total Pages</p>
                <p className="text-3xl font-bold text-royal-900">{pages?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Active Pages</p>
                <p className="text-3xl font-bold text-royal-900">{pages?.length || 0}</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-royal-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-royal-600 text-sm font-medium">Last Updated</p>
                <p className="text-3xl font-bold text-royal-900">Today</p>
              </div>
              <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-royal-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Pages Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-royal-100 overflow-hidden">
          <div className="p-6 border-b border-royal-100">
            <h2 className="text-2xl font-bold text-royal-900">All Pages</h2>
            <p className="text-royal-600 mt-1">Manage static page content and information</p>
          </div>
          
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600"></div>
              <p className="text-royal-600 mt-4">Loading page content...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-royal-50">
                    <TableHead className="text-royal-900 font-semibold">Page ID</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Title</TableHead>
                    <TableHead className="text-royal-900 font-semibold">Content Preview</TableHead>
                    <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pages?.map((page, index) => (
                    <TableRow key={page.id} className={index % 2 === 0 ? "bg-white" : "bg-royal-25"}>
                      <TableCell className="font-medium text-royal-900">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-royal-100 text-royal-700 capitalize">
                          {page.pageId}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium text-royal-900">
                        <p className="font-semibold text-lg">{page.title}</p>
                      </TableCell>
                      <TableCell className="text-royal-600 max-w-xs">
                        <p className="line-clamp-2 text-sm">
                          {page.content ? page.content.substring(0, 100) + '...' : 'No content available'}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditPage(page)}
                            className="border-royal-200 text-royal-700 hover:bg-royal-50 hover:border-royal-300"
                          >
                            Edit Content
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

        {/* Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
            <DialogHeader className="pb-6">
              <DialogTitle className="text-2xl font-bold text-royal-900">
                {editingPage ? `Editing: ${editingPage.title}` : "Edit Page Content"}
              </DialogTitle>
            </DialogHeader>
            <PageContentForm
              page={editingPage}
              onSubmit={onFormSubmit}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
