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
import { Banner } from "@/lib/types";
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
import { BannerForm } from "@/components/admin/BannerForm";
import { useToast } from "@/hooks/use-toast";
import { useMemoFirebase } from "@/firebase/provider";
import Image from "next/image";

export default function BannersPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const bannersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "banners");
  }, [firestore]);
  const { data: banners, isLoading } = useCollection<Banner>(bannersQuery);

  const handleAdd = () => {
    setEditingBanner(null);
    setDialogOpen(true);
  };

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this banner?") && firestore) {
        const bannerRef = doc(firestore, "banners", id);
        deleteDocumentNonBlocking(bannerRef);
        toast({ title: "Banner deleted successfully" });
    }
  };

  const onFormSubmit = (values: any) => {
    if (editingBanner && firestore) {
      const bannerRef = doc(firestore, "banners", editingBanner.id);
      updateDocumentNonBlocking(bannerRef, values);
      toast({ title: "Banner updated successfully" });
    } else {
      if(bannersQuery) {
        addDocumentNonBlocking(bannersQuery, values);
        toast({ title: "Banner added successfully" });
      }
    }
    setDialogOpen(false);
    setEditingBanner(null);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Banners</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAdd}>Add Banner</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingBanner ? "Edit Banner" : "Add New Banner"}
              </DialogTitle>
            </DialogHeader>
            <BannerForm
              banner={editingBanner}
              onSubmit={onFormSubmit}
            />
          </DialogContent>
        </Dialog>
      </div>
      {isLoading ? (
        <p>Loading banners...</p>
      ) : (
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Headline</TableHead>
                <TableHead>Link</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {banners?.map((banner) => (
                <TableRow key={banner.id}>
                   <TableCell>
                     {banner.imageUrl ? <Image src={banner.imageUrl} alt={banner.headline} width={100} height={56} className="rounded-md object-cover" /> : null}
                  </TableCell>
                  <TableCell className="font-medium">{banner.headline}</TableCell>
                  <TableCell>{banner.link}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(banner)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(banner.id)}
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
