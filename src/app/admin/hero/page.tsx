"use client";
import { useState, useMemo } from "react";
import { collection, doc, query, orderBy } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useCollection } from "@/firebase/firestore/use-collection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ImageUpload } from "@/components/ui/image-upload";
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
import Image from "next/image";
import { 
  Monitor, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Save, 
  X, 
  ArrowUp, 
  ArrowDown,
  ImageIcon,
  Type,
  MousePointer,
  AlignLeft,
  AlignCenter,
  AlignRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Banner } from "@/lib/types";

export default function HeroSectionPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const bannersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "banners"), orderBy('order', 'asc'));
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

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this hero section?")) {
      try {
        const bannerRef = doc(firestore!, "banners", id);
        deleteDocumentNonBlocking(bannerRef);
        toast({ title: "Hero section deleted successfully" });
      } catch (error) {
        toast({ 
          title: "Error", 
          description: "Failed to delete hero section", 
          variant: "destructive" 
        });
      }
    }
  };

  const handleSave = async (bannerData: Omit<Banner, "id">) => {
    try {
      const bannerRef = collection(firestore!, "banners");
      
      const dataToSave = {
        ...bannerData,
        createdAt: editingBanner?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      if (editingBanner) {
        updateDocumentNonBlocking(bannerRef, { ...dataToSave, id: editingBanner.id });
        toast({ title: "Hero section updated successfully" });
      } else {
        addDocumentNonBlocking(bannerRef, dataToSave);
        toast({ title: "Hero section added successfully" });
      }
      
      setDialogOpen(false);
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to save hero section", 
        variant: "destructive" 
      });
    }
  };

  const handleToggleActive = async (banner: Banner) => {
    try {
      const bannerRef = collection(firestore!, "banners");
      updateDocumentNonBlocking(bannerRef, { 
        ...banner, 
        isActive: !banner.isActive,
        updatedAt: new Date().toISOString()
      });
      toast({ 
        title: "Hero section updated", 
        description: `Hero section ${!banner.isActive ? 'activated' : 'deactivated'}` 
      });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to update hero section", 
        variant: "destructive" 
      });
    }
  };

  const activeBanners = banners?.filter(banner => banner.isActive !== false) || [];
  const inactiveBanners = banners?.filter(banner => banner.isActive === false) || [];

  const renderForm = () => {
    if (!dialogOpen) return null;

    return (
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingBanner ? "Edit Hero Section" : "Add New Hero Section"}
            </DialogTitle>
          </DialogHeader>
          <HeroSectionForm
            banner={editingBanner}
            onSave={handleSave}
            onCancel={() => setDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    );
  };

  const renderPreview = () => {
    if (!previewMode || !banners || banners.length === 0) return null;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold">Hero Section Preview</h3>
            <Button variant="outline" onClick={() => setPreviewMode(false)}>
              <X className="h-4 w-4 mr-2" />
              Close Preview
            </Button>
          </div>
          <div className="p-4">
            <HeroCarouselPreview banners={banners} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-royal-100 rounded-xl flex items-center justify-center">
                <Monitor className="h-6 w-6 text-royal-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-royal-900">Hero Section Management</h1>
                <p className="text-royal-600">Manage your homepage hero carousel content</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => setPreviewMode(true)}
                disabled={!banners || banners.length === 0}
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button onClick={handleAdd} className="bg-royal-600 hover:bg-royal-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Hero Section
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border border-royal-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Total Sections</p>
                  <p className="text-2xl font-bold text-royal-900">{banners?.length || 0}</p>
                </div>
                <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center">
                  <Monitor className="h-6 w-6 text-royal-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border border-royal-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Active Sections</p>
                  <p className="text-2xl font-bold text-green-600">{activeBanners.length}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Eye className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border border-royal-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Inactive Sections</p>
                  <p className="text-2xl font-bold text-gray-600">{inactiveBanners.length}</p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <EyeOff className="h-6 w-6 text-gray-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border border-royal-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-royal-600 text-sm font-medium">Carousel Items</p>
                  <p className="text-2xl font-bold text-blue-600">{activeBanners.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Type className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Hero Sections List */}
        <Card className="shadow-xl border-0 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-royal-900">Hero Sections</CardTitle>
            <CardDescription>
              Manage your homepage hero carousel slides with background images, text, and buttons
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto"></div>
                <p className="text-royal-600 mt-4">Loading hero sections...</p>
              </div>
            ) : banners && banners.length > 0 ? (
              <div className="space-y-6">
                {/* Active Hero Sections */}
                {activeBanners.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-royal-900 mb-4 flex items-center gap-2">
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                      Active Hero Sections ({activeBanners.length})
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {activeBanners.map((banner) => (
                        <HeroSectionCard
                          key={banner.id}
                          banner={banner}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                          onToggleActive={handleToggleActive}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Inactive Hero Sections */}
                {inactiveBanners.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-royal-900 mb-4 flex items-center gap-2">
                      <Badge variant="secondary">Inactive</Badge>
                      Inactive Hero Sections ({inactiveBanners.length})
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {inactiveBanners.map((banner) => (
                        <HeroSectionCard
                          key={banner.id}
                          banner={banner}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                          onToggleActive={handleToggleActive}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-royal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ImageIcon className="h-8 w-8 text-royal-600" />
                </div>
                <h3 className="text-lg font-semibold text-royal-900 mb-2">No Hero Sections</h3>
                <p className="text-royal-600 mb-6">Create your first hero section to get started</p>
                <Button onClick={handleAdd} className="bg-royal-600 hover:bg-royal-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Hero Section
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Form Dialog */}
        {renderForm()}

        {/* Preview Modal */}
        {renderPreview()}
      </div>
    </div>
  );
}

// Hero Section Card Component
function HeroSectionCard({ 
  banner, 
  onEdit, 
  onDelete, 
  onToggleActive 
}: { 
  banner: Banner; 
  onEdit: (banner: Banner) => void; 
  onDelete: (id: string) => void; 
  onToggleActive: (banner: Banner) => void;
}) {
  return (
    <Card className="hover:shadow-lg transition-shadow border border-royal-100">
      <CardContent className="p-0">
        {/* Image Preview */}
        <div className="relative h-48 w-full">
          {banner.imageUrl ? (
            <Image
              src={banner.imageUrl}
              alt={banner.headline}
              fill
              className="object-cover rounded-t-lg"
            />
          ) : (
            <div className="h-full w-full bg-royal-100 flex items-center justify-center">
              <ImageIcon className="h-12 w-12 text-royal-400" />
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge variant={banner.isActive !== false ? "default" : "secondary"}>
              {banner.isActive !== false ? "Active" : "Inactive"}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="space-y-2 mb-4">
            <h4 className="font-semibold text-royal-900 line-clamp-1">{banner.headline}</h4>
            <p className="text-sm text-royal-600 line-clamp-2">{banner.subheading}</p>
            <div className="flex items-center gap-2 text-xs text-royal-500">
              <span>Order: {banner.order || 0}</span>
              {banner.textAlignment && (
                <>
                  <span>•</span>
                  <span>Align: {banner.textAlignment}</span>
                </>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => onEdit(banner)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button 
                size="sm" 
                variant="outline" 
                onClick={() => onToggleActive(banner)}
              >
                {banner.isActive !== false ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button size="sm" variant="outline" onClick={() => onDelete(banner.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Hero Section Form Component
function HeroSectionForm({ 
  banner, 
  onSave, 
  onCancel 
}: { 
  banner: Banner | null; 
  onSave: (data: Omit<Banner, "id">) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    imageUrl: banner?.imageUrl || '',
    headline: banner?.headline || '',
    subheading: banner?.subheading || '',
    link: banner?.link || '',
    buttonText: banner?.buttonText || 'Start Learning Today',
    secondaryButtonText: banner?.secondaryButtonText || 'Explore Courses',
    secondaryButtonLink: banner?.secondaryButtonLink || '/courses',
    order: banner?.order || 0,
    isActive: banner?.isActive !== false,
    overlayOpacity: banner?.overlayOpacity || 70,
    textAlignment: banner?.textAlignment || 'center' as 'left' | 'center' | 'right',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image Upload */}
        <div className="md:col-span-2">
          <ImageUpload
            value={formData.imageUrl}
            onChange={(url) => setFormData({ ...formData, imageUrl: url })}
            onRemove={() => setFormData({ ...formData, imageUrl: '' })}
            maxSize={10}
            folder="hero-images"
          />
        </div>

        {/* Headline */}
        <div className="md:col-span-2">
          <Label htmlFor="headline">Main Headline</Label>
          <Input
            id="headline"
            value={formData.headline}
            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
            placeholder="Enter main headline"
            required
          />
        </div>

        {/* Subheading */}
        <div className="md:col-span-2">
          <Label htmlFor="subheading">Subheading</Label>
          <Textarea
            id="subheading"
            value={formData.subheading}
            onChange={(e) => setFormData({ ...formData, subheading: e.target.value })}
            placeholder="Enter subheading text"
            rows={3}
            required
          />
        </div>

        {/* Primary Button */}
        <div>
          <Label htmlFor="buttonText">Primary Button Text</Label>
          <Input
            id="buttonText"
            value={formData.buttonText}
            onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
            placeholder="Start Learning Today"
          />
        </div>

        <div>
          <Label htmlFor="link">Primary Button Link</Label>
          <Input
            id="link"
            value={formData.link}
            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            placeholder="/courses"
            required
          />
        </div>

        {/* Secondary Button */}
        <div>
          <Label htmlFor="secondaryButtonText">Secondary Button Text</Label>
          <Input
            id="secondaryButtonText"
            value={formData.secondaryButtonText}
            onChange={(e) => setFormData({ ...formData, secondaryButtonText: e.target.value })}
            placeholder="Explore Courses"
          />
        </div>

        <div>
          <Label htmlFor="secondaryButtonLink">Secondary Button Link</Label>
          <Input
            id="secondaryButtonLink"
            value={formData.secondaryButtonLink}
            onChange={(e) => setFormData({ ...formData, secondaryButtonLink: e.target.value })}
            placeholder="/about"
          />
        </div>

        {/* Order and Alignment */}
        <div>
          <Label htmlFor="order">Display Order</Label>
          <Input
            id="order"
            type="number"
            value={formData.order}
            onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
            placeholder="0"
          />
        </div>

        <div>
          <Label htmlFor="textAlignment">Text Alignment</Label>
          <Select
            value={formData.textAlignment}
            onValueChange={(value: 'left' | 'center' | 'right') => 
              setFormData({ ...formData, textAlignment: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="left">
                <div className="flex items-center gap-2">
                  <AlignLeft className="h-4 w-4" />
                  Left
                </div>
              </SelectItem>
              <SelectItem value="center">
                <div className="flex items-center gap-2">
                  <AlignCenter className="h-4 w-4" />
                  Center
                </div>
              </SelectItem>
              <SelectItem value="right">
                <div className="flex items-center gap-2">
                  <AlignRight className="h-4 w-4" />
                  Right
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Overlay Opacity */}
        <div className="md:col-span-2">
          <Label htmlFor="overlayOpacity">Overlay Opacity: {formData.overlayOpacity}%</Label>
          <Slider
            value={[formData.overlayOpacity]}
            onValueChange={([value]) => setFormData({ ...formData, overlayOpacity: value })}
            max={100}
            min={0}
            step={10}
            className="mt-2"
          />
        </div>

        {/* Active Status */}
        <div className="md:col-span-2">
          <div className="flex items-center space-x-2">
            <Switch
              id="isActive"
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
            />
            <Label htmlFor="isActive">Active (visible on homepage)</Label>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 pt-4 border-t">
        <Button type="submit" className="bg-royal-600 hover:bg-royal-700">
          <Save className="h-4 w-4 mr-2" />
          {banner ? 'Update' : 'Create'} Hero Section
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
      </div>
    </form>
  );
}

// Hero Carousel Preview Component
function HeroCarouselPreview({ banners }: { banners: Banner[] }) {
  const activeBanners = banners.filter(banner => banner.isActive !== false);
  
  if (activeBanners.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No active hero sections to preview
      </div>
    );
  }

  return (
    <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden rounded-lg">
      {activeBanners[0] && (
        <>
          {activeBanners[0].imageUrl && (
            <Image
              src={activeBanners[0].imageUrl}
              alt={activeBanners[0].headline}
              fill
              className="object-cover"
            />
          )}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-royal-900/70 via-royal-800/50 to-royal-900/30"
            style={{ opacity: (activeBanners[0].overlayOpacity || 70) / 100 }}
          />
          <div className={`absolute inset-0 flex flex-col justify-center text-white p-8 ${
            activeBanners[0].textAlignment === 'left' ? 'items-start text-left' :
            activeBanners[0].textAlignment === 'right' ? 'items-end text-right' :
            'items-center text-center'
          }`}>
            <div className="max-w-4xl">
              <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl leading-tight">
                {activeBanners[0].headline}
              </h1>
              <p className="mt-6 text-lg text-royal-100 md:text-xl leading-relaxed">
                {activeBanners[0].subheading}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-royal-600 hover:bg-royal-700 text-white px-8 py-4 text-lg font-semibold">
                  {activeBanners[0].buttonText || 'Start Learning Today'}
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-royal-900 px-8 py-4 text-lg font-semibold">
                  {activeBanners[0].secondaryButtonText || 'Explore Courses'}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}