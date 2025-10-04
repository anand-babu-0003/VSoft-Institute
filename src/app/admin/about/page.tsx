"use client";

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Users, 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  X,
  Info
} from 'lucide-react';
import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Mission, TeamMember, JourneyMilestone } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { TeamImageUpload, ContentImageUpload } from '@/components/ui/image-upload-variants';

export default function AboutPageManagement() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('missions');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Handle URL parameter for tab switching
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['missions', 'team', 'journey'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  // Queries for all three collections
  const missionsQuery = useMemo(() => firestore ? query(collection(firestore, "missions"), orderBy('order', 'asc')) : null, [firestore]);
  const { data: missions, isLoading: missionsLoading } = useCollection<Mission>(missionsQuery);

  const teamQuery = useMemo(() => firestore ? query(collection(firestore, "team_members"), orderBy('order', 'asc')) : null, [firestore]);
  const { data: teamMembers, isLoading: teamLoading } = useCollection<TeamMember>(teamQuery);

  const journeyQuery = useMemo(() => firestore ? query(collection(firestore, "journey_milestones"), orderBy('order', 'asc')) : null, [firestore]);
  const { data: journeyMilestones, isLoading: journeyLoading } = useCollection<JourneyMilestone>(journeyQuery);

  const handleAdd = () => {
    setIsAdding(true);
    setEditingItem(null);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setIsAdding(false);
  };

  const handleSave = async (data: any) => {
    try {
      const collectionName = activeTab === 'missions' ? 'missions' : 
                           activeTab === 'team' ? 'team_members' : 'journey_milestones';
      
      const itemData = {
        ...data,
        order: data.order || 0,
        isActive: data.isActive !== undefined ? data.isActive : true,
        createdAt: editingItem?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (editingItem) {
        const itemRef = collection(firestore!, collectionName);
        updateDocumentNonBlocking(itemRef, itemData);
        toast({ title: `${activeTab.slice(0, -1)} updated successfully` });
      } else {
        const itemRef = collection(firestore!, collectionName);
        addDocumentNonBlocking(itemRef, itemData);
        toast({ title: `${activeTab.slice(0, -1)} added successfully` });
      }

      handleCancel();
    } catch (error) {
      toast({ 
        title: 'Error', 
        description: 'Failed to save item', 
        variant: 'destructive' 
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        const collectionName = activeTab === 'missions' ? 'missions' : 
                             activeTab === 'team' ? 'team_members' : 'journey_milestones';
        const itemRef = collection(firestore!, collectionName);
        deleteDocumentNonBlocking(itemRef);
        toast({ title: 'Item deleted successfully' });
      } catch (error) {
        toast({ 
          title: 'Error', 
          description: 'Failed to delete item', 
          variant: 'destructive' 
        });
      }
    }
  };

  const renderForm = () => {
    if (!isAdding && !editingItem) return null;

    const isMission = activeTab === 'missions';
    const isTeam = activeTab === 'team';
    const isJourney = activeTab === 'journey';

    return (
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>
            {editingItem ? `Edit ${activeTab.slice(0, -1)}` : `Add New ${activeTab.slice(0, -1)}`}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                defaultValue={editingItem?.title || ''}
                placeholder="Enter title"
              />
            </div>
            <div>
              <Label htmlFor="order">Order</Label>
              <Input
                id="order"
                type="number"
                defaultValue={editingItem?.order || 0}
                placeholder="Display order"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              defaultValue={editingItem?.content || editingItem?.description || editingItem?.bio || ''}
              placeholder="Enter content"
              rows={4}
            />
          </div>

          {isTeam && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="role">Role</Label>
                <Input
                  id="role"
                  defaultValue={editingItem?.role || ''}
                  placeholder="Team member role"
                />
              </div>
              <TeamImageUpload
                value={editingItem?.image || ''}
                onChange={(url) => {
                  const imageInput = document.getElementById('image') as HTMLInputElement;
                  if (imageInput) imageInput.value = url;
                }}
                onRemove={() => {
                  const imageInput = document.getElementById('image') as HTMLInputElement;
                  if (imageInput) imageInput.value = '';
                }}
                role={editingItem?.role}
              />
            </div>
          )}

          {isJourney && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  defaultValue={editingItem?.year || ''}
                  placeholder="Year"
                />
              </div>
              <ContentImageUpload
                value={editingItem?.image || ''}
                onChange={(url) => {
                  const imageInput = document.getElementById('image') as HTMLInputElement;
                  if (imageInput) imageInput.value = url;
                }}
                onRemove={() => {
                  const imageInput = document.getElementById('image') as HTMLInputElement;
                  if (imageInput) imageInput.value = '';
                }}
                title={editingItem?.title}
              />
            </div>
          )}

          {/* Hidden image input for form compatibility */}
          <input type="hidden" id="image" defaultValue={editingItem?.image || ''} />

          <div className="flex items-center space-x-2">
            <Switch
              id="isActive"
              defaultChecked={editingItem?.isActive !== false}
            />
            <Label htmlFor="isActive">Active</Label>
          </div>

          <div className="flex gap-2">
            <Button onClick={() => handleSave({
              title: (document.getElementById('title') as HTMLInputElement)?.value,
              content: (document.getElementById('content') as HTMLInputElement)?.value,
              order: parseInt((document.getElementById('order') as HTMLInputElement)?.value || '0'),
              isActive: (document.getElementById('isActive') as HTMLInputElement)?.checked,
              ...(isTeam && {
                role: (document.getElementById('role') as HTMLInputElement)?.value,
                image: (document.getElementById('image') as HTMLInputElement)?.value,
              }),
              ...(isJourney && {
                year: (document.getElementById('year') as HTMLInputElement)?.value,
                image: (document.getElementById('image') as HTMLInputElement)?.value,
              }),
            })}>
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" onClick={handleCancel}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderMissions = () => (
    <div className="space-y-4">
      {missionsLoading ? (
        <div className="text-center py-8">Loading missions...</div>
      ) : missions && missions.length > 0 ? (
        missions.map((mission) => (
          <Card key={mission.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{mission.title}</h3>
                    <Badge variant={mission.isActive ? "default" : "secondary"}>
                      {mission.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <Badge variant="outline">Order: {mission.order}</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">{mission.content}</p>
                  {mission.image && (
                    <img 
                      src={mission.image} 
                      alt={mission.title}
                      className="w-32 h-20 object-cover rounded"
                    />
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(mission)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(mission.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <div className="text-center py-8 text-gray-500">
          No missions found. Add your first mission to get started.
        </div>
      )}
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-4">
      {teamLoading ? (
        <div className="text-center py-8">Loading team members...</div>
      ) : teamMembers && teamMembers.length > 0 ? (
        teamMembers.map((member) => (
          <Card key={member.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {member.image && (
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                    <Badge variant={member.isActive ? "default" : "secondary"}>
                      {member.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <Badge variant="outline">Order: {member.order}</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{member.role}</p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(member)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(member.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <div className="text-center py-8 text-gray-500">
          No team members found. Add your first team member to get started.
        </div>
      )}
    </div>
  );

  const renderJourney = () => (
    <div className="space-y-4">
      {journeyLoading ? (
        <div className="text-center py-8">Loading journey milestones...</div>
      ) : journeyMilestones && journeyMilestones.length > 0 ? (
        journeyMilestones.map((milestone) => (
          <Card key={milestone.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-royal-100 rounded-full flex items-center justify-center">
                    <span className="text-royal-600 font-bold">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{milestone.title}</h3>
                    <Badge variant={milestone.isActive ? "default" : "secondary"}>
                      {milestone.isActive ? "Active" : "Inactive"}
                    </Badge>
                    <Badge variant="outline">Order: {milestone.order}</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">{milestone.description}</p>
                  {milestone.image && (
                    <img 
                      src={milestone.image} 
                      alt={milestone.title}
                      className="w-32 h-20 object-cover rounded"
                    />
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(milestone)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(milestone.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <div className="text-center py-8 text-gray-500">
          No journey milestones found. Add your first milestone to get started.
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-royal-100 rounded-xl flex items-center justify-center">
              <Info className="h-6 w-6 text-royal-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-royal-900">About Page Management</h1>
              <p className="text-royal-600">Manage your mission, team, and journey content</p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button onClick={handleAdd} className="bg-royal-600 hover:bg-royal-700">
              <Plus className="h-4 w-4 mr-2" />
              Add New Item
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-royal-100 rounded-xl p-1 mb-8">
            <TabsTrigger value="missions" className="data-[state=active]:bg-royal-600 data-[state=active]:text-white">
              <Target className="h-4 w-4 mr-2" />
              Missions
            </TabsTrigger>
            <TabsTrigger value="team" className="data-[state=active]:bg-royal-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Team
            </TabsTrigger>
            <TabsTrigger value="journey" className="data-[state=active]:bg-royal-600 data-[state=active]:text-white">
              <MapPin className="h-4 w-4 mr-2" />
              Journey
            </TabsTrigger>
          </TabsList>

          {/* Form */}
          {renderForm()}

          {/* Content */}
          <TabsContent value="missions">
            <Card>
              <CardHeader>
                <CardTitle>Mission Statements</CardTitle>
                <CardDescription>
                  Manage your organization's mission statements and values
                </CardDescription>
              </CardHeader>
              <CardContent>
                {renderMissions()}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team">
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>
                  Manage your team member profiles and information
                </CardDescription>
              </CardHeader>
              <CardContent>
                {renderTeam()}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="journey">
            <Card>
              <CardHeader>
                <CardTitle>Journey Milestones</CardTitle>
                <CardDescription>
                  Manage your organization's journey and key milestones
                </CardDescription>
              </CardHeader>
              <CardContent>
                {renderJourney()}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
