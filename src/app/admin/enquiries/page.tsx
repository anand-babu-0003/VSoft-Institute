"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  MessageSquare, 
  Search, 
  Filter, 
  RefreshCw,
  Download,
  Settings,
  Eye,
  Trash2,
  Reply
} from 'lucide-react';
import { useEnquiries, useEnquiryStats, useEnquiryActions } from '@/hooks/use-enquiries';
import { EnquiryTable } from '@/components/enquiry/EnquiryTable';
import { EnquiryStats } from '@/components/enquiry/EnquiryStats';
import { EnquiryFilters, EnquiryStatus, EnquiryCategory } from '@/lib/types/enquiry';

export default function EnquiriesPage() {
  const [filters, setFilters] = useState<EnquiryFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);

  const { enquiries, loading, error, hasMore, refresh, loadMore } = useEnquiries(filters);
  const { stats, loading: statsLoading } = useEnquiryStats();
  const { 
    updateEnquiry, 
    deleteEnquiry, 
    bulkUpdateStatus, 
    bulkDelete,
    loading: actionLoading 
  } = useEnquiryActions();

  // Filter enquiries based on search term
  const filteredEnquiries = useMemo(() => {
    if (!searchTerm.trim()) return enquiries;
    
    const searchLower = searchTerm.toLowerCase();
    return enquiries.filter(enquiry => 
      enquiry.name.toLowerCase().includes(searchLower) ||
      enquiry.email.toLowerCase().includes(searchLower) ||
      enquiry.subject?.toLowerCase().includes(searchLower) ||
      enquiry.message.toLowerCase().includes(searchLower) ||
      enquiry.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }, [enquiries, searchTerm]);

  const handleStatusUpdate = async (id: string, status: EnquiryStatus) => {
    await updateEnquiry(id, { status });
    refresh();
  };

  const handleDelete = async (id: string) => {
    await deleteEnquiry(id);
    refresh();
  };

  const handleBulkAction = async (ids: string[], action: string) => {
    switch (action) {
      case 'mark-read':
        await bulkUpdateStatus(ids, 'read');
        break;
      case 'mark-replied':
        await bulkUpdateStatus(ids, 'replied');
        break;
      case 'delete':
        await bulkDelete(ids);
        break;
    }
    setSelectedIds([]);
    refresh();
  };

  const handleFilterChange = (key: keyof EnquiryFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  const exportEnquiries = () => {
    // TODO: Implement CSV export
    console.log('Exporting enquiries...');
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <MessageSquare className="h-16 w-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-royal-900 mb-2">Error Loading Enquiries</h3>
              <p className="text-royal-600 mb-4">{error}</p>
              <Button onClick={refresh} className="bg-royal-600 hover:bg-royal-700">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="p-6 md:p-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-royal-100 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-royal-900 font-headline">Enquiry Management</h1>
              <p className="text-royal-600 text-lg mt-2">View and manage student enquiries and course inquiries.</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={refresh}
                variant="outline"
                className="border-royal-200 text-royal-700 hover:bg-royal-50"
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                onClick={exportEnquiries}
                variant="outline"
                className="border-royal-200 text-royal-700 hover:bg-royal-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8">
          <EnquiryStats stats={stats} loading={statsLoading} />
        </div>

        {/* Filters and Search */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-royal-900 flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters & Search
            </CardTitle>
            <CardDescription className="text-royal-600">
              Filter and search through enquiries
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-royal-700">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-royal-400" />
                  <Input
                    placeholder="Search enquiries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-royal-200 focus:border-royal-500"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-royal-700">Status</label>
                <Select
                  value={filters.status?.[0] || 'all'}
                  onValueChange={(value) => 
                    handleFilterChange('status', value && value !== 'all' ? [value as EnquiryStatus] : undefined)
                  }
                >
                  <SelectTrigger className="border-royal-200 focus:border-royal-500">
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="read">Read</SelectItem>
                    <SelectItem value="replied">Replied</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-royal-700">Category</label>
                <Select
                  value={filters.category?.[0] || 'all'}
                  onValueChange={(value) => 
                    handleFilterChange('category', value && value !== 'all' ? [value as EnquiryCategory] : undefined)
                  }
                >
                  <SelectTrigger className="border-royal-200 focus:border-royal-500">
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All categories</SelectItem>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Support">Support</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Technical">Technical</SelectItem>
                    <SelectItem value="Billing">Billing</SelectItem>
                    <SelectItem value="Course">Course</SelectItem>
                    <SelectItem value="Admission">Admission</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Clear Filters */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-royal-700">&nbsp;</label>
                <Button
                  onClick={clearFilters}
                  variant="outline"
                  className="w-full border-royal-200 text-royal-700 hover:bg-royal-50"
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enquiries Table */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold text-royal-900">Enquiries</CardTitle>
                <CardDescription className="text-royal-600">
                  {filteredEnquiries.length} enquiry(ies) found
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {selectedIds.length > 0 && (
                  <Badge variant="outline" className="border-royal-200 text-royal-700">
                    {selectedIds.length} selected
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <EnquiryTable
              enquiries={filteredEnquiries}
              loading={loading}
              onView={setSelectedEnquiry}
              onUpdateStatus={handleStatusUpdate}
              onDelete={handleDelete}
              onBulkAction={handleBulkAction}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
            />
            
            {/* Load More Button */}
            {hasMore && (
              <div className="text-center mt-6">
                <Button
                  onClick={loadMore}
                  disabled={loading}
                  variant="outline"
                  className="border-royal-200 text-royal-700 hover:bg-royal-50"
                >
                  {loading ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="h-4 w-4 mr-2" />
                  )}
                  Load More
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enquiry Detail Modal */}
        {selectedEnquiry && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-royal-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-royal-900">Enquiry Details</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedEnquiry(null)}
                    className="text-royal-600 hover:text-royal-900"
                  >
                    ✕
                  </Button>
                </div>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-royal-600">Name</label>
                    <p className="text-royal-900 font-semibold">{selectedEnquiry.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-600">Email</label>
                    <p className="text-royal-900">{selectedEnquiry.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-600">Phone</label>
                    <p className="text-royal-900">{selectedEnquiry.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-600">Category</label>
                    <Badge className="bg-royal-100 text-royal-800">
                      {selectedEnquiry.category}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-600">Subject</label>
                    <p className="text-royal-900">{selectedEnquiry.subject || 'No subject'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-royal-600">Status</label>
                    <Badge className="bg-blue-100 text-blue-800">
                      {selectedEnquiry.status}
                    </Badge>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-royal-600">Message</label>
                  <div className="mt-2 p-4 bg-royal-50 rounded-lg">
                    <p className="text-royal-900 whitespace-pre-wrap">{selectedEnquiry.message}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button
                    onClick={() => {
                      handleStatusUpdate(selectedEnquiry.id, 'replied');
                      setSelectedEnquiry(null);
                    }}
                    className="bg-royal-600 hover:bg-royal-700 text-white"
                    disabled={actionLoading === selectedEnquiry.id}
                  >
                    <Reply className="h-4 w-4 mr-2" />
                    Mark as Replied
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleStatusUpdate(selectedEnquiry.id, 'closed');
                      setSelectedEnquiry(null);
                    }}
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                    disabled={actionLoading === selectedEnquiry.id}
                  >
                    Close Enquiry
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}