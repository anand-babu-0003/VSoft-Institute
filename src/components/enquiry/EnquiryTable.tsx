"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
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
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Enquiry, 
  EnquiryStatus, 
  EnquiryCategory 
} from '@/lib/types/enquiry';
import { 
  Mail, 
  Phone, 
  Calendar, 
  Eye, 
  Trash2, 
  Reply, 
  MoreHorizontal,
  CheckCircle,
  Clock,
  AlertCircle,
  User
} from 'lucide-react';

interface EnquiryTableProps {
  enquiries: Enquiry[];
  loading?: boolean;
  onView: (enquiry: Enquiry) => void;
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onDelete: (id: string) => void;
  onBulkAction?: (ids: string[], action: string) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
}

const statusConfig: Record<EnquiryStatus, { color: string; icon: React.ReactNode; label: string }> = {
  new: { color: 'bg-blue-100 text-blue-800', icon: <AlertCircle className="h-3 w-3" />, label: 'New' },
  read: { color: 'bg-yellow-100 text-yellow-800', icon: <Eye className="h-3 w-3" />, label: 'Read' },
  replied: { color: 'bg-green-100 text-green-800', icon: <Reply className="h-3 w-3" />, label: 'Replied' },
  closed: { color: 'bg-gray-100 text-gray-800', icon: <CheckCircle className="h-3 w-3" />, label: 'Closed' },
};

const priorityConfig: Record<string, { color: string; label: string }> = {
  low: { color: 'bg-gray-100 text-gray-800', label: 'Low' },
  medium: { color: 'bg-yellow-100 text-yellow-800', label: 'Medium' },
  high: { color: 'bg-red-100 text-red-800', label: 'High' },
};

const categoryConfig: Record<EnquiryCategory, { color: string }> = {
  General: { color: 'bg-blue-100 text-blue-800' },
  Support: { color: 'bg-green-100 text-green-800' },
  Sales: { color: 'bg-purple-100 text-purple-800' },
  Technical: { color: 'bg-orange-100 text-orange-800' },
  Billing: { color: 'bg-red-100 text-red-800' },
  Course: { color: 'bg-indigo-100 text-indigo-800' },
  Admission: { color: 'bg-pink-100 text-pink-800' },
};

export function EnquiryTable({
  enquiries,
  loading = false,
  onView,
  onUpdateStatus,
  onDelete,
  onBulkAction,
  selectedIds = [],
  onSelectionChange,
}: EnquiryTableProps) {
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectionChange?.(enquiries.map(e => e.id));
    } else {
      onSelectionChange?.([]);
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      onSelectionChange?.([...selectedIds, id]);
    } else {
      onSelectionChange?.(selectedIds.filter(selectedId => selectedId !== id));
    }
  };

  const handleAction = async (id: string, action: () => Promise<void>) => {
    setActionLoading(id);
    try {
      await action();
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Invalid Date';
    }
  };

  const truncateText = (text: string, maxLength: number = 50) => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-royal-600 mx-auto mb-4"></div>
          <p className="text-royal-600">Loading enquiries...</p>
        </div>
      </div>
    );
  }

  if (enquiries.length === 0) {
    return (
      <div className="text-center py-12">
        <Mail className="h-16 w-16 text-royal-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-royal-900 mb-2">No Enquiries Found</h3>
        <p className="text-royal-600">No enquiries match your current filters.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Bulk Actions */}
      {selectedIds.length > 0 && onBulkAction && (
        <div className="bg-royal-50 border border-royal-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-royal-900">
              {selectedIds.length} enquiry(ies) selected
            </span>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onBulkAction(selectedIds, 'mark-read')}
                className="border-royal-200 text-royal-700 hover:bg-royal-50"
              >
                Mark as Read
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onBulkAction(selectedIds, 'mark-replied')}
                className="border-royal-200 text-royal-700 hover:bg-royal-50"
              >
                Mark as Replied
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onBulkAction(selectedIds, 'delete')}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Selected
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="border border-royal-200 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-royal-50">
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedIds.length === enquiries.length && enquiries.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead className="text-royal-900 font-semibold">Contact</TableHead>
              <TableHead className="text-royal-900 font-semibold">Subject</TableHead>
              <TableHead className="text-royal-900 font-semibold">Category</TableHead>
              <TableHead className="text-royal-900 font-semibold">Status</TableHead>
              <TableHead className="text-royal-900 font-semibold">Priority</TableHead>
              <TableHead className="text-royal-900 font-semibold">Date</TableHead>
              <TableHead className="text-royal-900 font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {enquiries.map((enquiry) => (
              <TableRow key={enquiry.id} className="hover:bg-royal-25">
                <TableCell>
                  <Checkbox
                    checked={selectedIds.includes(enquiry.id)}
                    onCheckedChange={(checked) => handleSelectOne(enquiry.id, checked as boolean)}
                  />
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="font-semibold text-royal-900">{enquiry.name}</div>
                    <div className="flex items-center gap-2 text-sm text-royal-600">
                      <Mail className="h-3 w-3" />
                      <span className="truncate max-w-[200px]">{enquiry.email}</span>
                    </div>
                    {enquiry.phone && (
                      <div className="flex items-center gap-2 text-sm text-royal-600">
                        <Phone className="h-3 w-3" />
                        <span>{enquiry.phone}</span>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium text-royal-900">
                      {enquiry.subject || 'No subject'}
                    </div>
                    <div className="text-sm text-royal-600 line-clamp-2">
                      {truncateText(enquiry.message, 60)}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={categoryConfig[enquiry.category]?.color || 'bg-gray-100 text-gray-800'}>
                    {enquiry.category}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={statusConfig[enquiry.status].color}>
                    <div className="flex items-center gap-1">
                      {statusConfig[enquiry.status].icon}
                      {statusConfig[enquiry.status].label}
                    </div>
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={priorityConfig[enquiry.priority]?.color || 'bg-gray-100 text-gray-800'}>
                    {priorityConfig[enquiry.priority]?.label || enquiry.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-sm text-royal-600">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(enquiry.createdAt)}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onView(enquiry)}
                      className="border-royal-200 text-royal-700 hover:bg-royal-50"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-royal-200 text-royal-700 hover:bg-royal-50"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        
                        {enquiry.status === 'new' && (
                          <DropdownMenuItem
                            onClick={() => handleAction(enquiry.id, () => onUpdateStatus(enquiry.id, 'read'))}
                            disabled={actionLoading === enquiry.id}
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Mark as Read
                          </DropdownMenuItem>
                        )}
                        
                        {enquiry.status === 'read' && (
                          <DropdownMenuItem
                            onClick={() => handleAction(enquiry.id, () => onUpdateStatus(enquiry.id, 'replied'))}
                            disabled={actionLoading === enquiry.id}
                          >
                            <Reply className="h-4 w-4 mr-2" />
                            Mark as Replied
                          </DropdownMenuItem>
                        )}
                        
                        {enquiry.status !== 'closed' && (
                          <DropdownMenuItem
                            onClick={() => handleAction(enquiry.id, () => onUpdateStatus(enquiry.id, 'closed'))}
                            disabled={actionLoading === enquiry.id}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Close Enquiry
                          </DropdownMenuItem>
                        )}
                        
                        <DropdownMenuSeparator />
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem
                              onSelect={(e) => e.preventDefault()}
                              className="text-red-600 focus:text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Enquiry</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this enquiry? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleAction(enquiry.id, () => onDelete(enquiry.id))}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
