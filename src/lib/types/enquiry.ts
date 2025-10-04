export type EnquiryStatus = 'new' | 'read' | 'replied' | 'closed';
export type EnquiryCategory = 'General' | 'Support' | 'Sales' | 'Technical' | 'Billing' | 'Course' | 'Admission';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  category: EnquiryCategory;
  message: string;
  status: EnquiryStatus;
  priority: 'low' | 'medium' | 'high';
  source: 'website' | 'phone' | 'email' | 'social' | 'referral';
  assignedTo?: string; // User ID of admin/instructor assigned
  tags: string[];
  notes?: string; // Internal notes for admins
  response?: {
    message: string;
    respondedBy: string;
    respondedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryFilters {
  status?: EnquiryStatus[];
  category?: EnquiryCategory[];
  priority?: ('low' | 'medium' | 'high')[];
  assignedTo?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  search?: string;
}

export interface EnquiryStats {
  total: number;
  new: number;
  read: number;
  replied: number;
  closed: number;
  thisWeek: number;
  thisMonth: number;
  byCategory: Record<EnquiryCategory, number>;
  byPriority: Record<'low' | 'medium' | 'high', number>;
  averageResponseTime: number; // in hours
}

export interface EnquiryFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  category: EnquiryCategory;
  message: string;
  source: 'website' | 'phone' | 'email' | 'social' | 'referral';
}

export interface EnquiryUpdateData {
  status?: EnquiryStatus;
  priority?: 'low' | 'medium' | 'high';
  assignedTo?: string;
  tags?: string[];
  notes?: string;
  response?: {
    message: string;
    respondedBy: string;
    respondedAt: string;
  };
}
