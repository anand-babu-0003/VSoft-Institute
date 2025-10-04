import { 
  collection, 
  doc, 
  query, 
  where, 
  orderBy, 
  limit, 
  startAfter,
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  Timestamp,
  QueryDocumentSnapshot,
  DocumentData
} from 'firebase/firestore';
import { Firestore } from 'firebase/firestore';
import { 
  Enquiry, 
  EnquiryFilters, 
  EnquiryStats, 
  EnquiryFormData, 
  EnquiryUpdateData,
  EnquiryStatus,
  EnquiryCategory 
} from '@/lib/types/enquiry';

export class EnquiryService {
  private firestore: Firestore;
  private collectionName = 'enquiries';

  constructor(firestore: Firestore) {
    this.firestore = firestore;
  }

  // ===== CRUD OPERATIONS =====
  
  async getEnquiries(filters?: EnquiryFilters, lastDoc?: QueryDocumentSnapshot<DocumentData>): Promise<{
    enquiries: Enquiry[];
    lastDoc?: QueryDocumentSnapshot<DocumentData>;
    hasMore: boolean;
  }> {
    try {
      console.log('EnquiryService.getEnquiries called with filters:', filters);
      
      let q = query(collection(this.firestore, this.collectionName));
      console.log('Base query created for collection:', this.collectionName);

      // Apply filters
      if (filters) {
        if (filters.status && filters.status.length > 0) {
          console.log('Adding status filter:', filters.status);
          q = query(q, where('status', 'in', filters.status));
        }
        if (filters.category && filters.category.length > 0) {
          console.log('Adding category filter:', filters.category);
          q = query(q, where('category', 'in', filters.category));
        }
        if (filters.priority && filters.priority.length > 0) {
          console.log('Adding priority filter:', filters.priority);
          q = query(q, where('priority', 'in', filters.priority));
        }
        if (filters.assignedTo) {
          console.log('Adding assignedTo filter:', filters.assignedTo);
          q = query(q, where('assignedTo', '==', filters.assignedTo));
        }
        if (filters.dateRange) {
          console.log('Adding date range filter:', filters.dateRange);
          q = query(q, 
            where('createdAt', '>=', Timestamp.fromDate(new Date(filters.dateRange.start))),
            where('createdAt', '<=', Timestamp.fromDate(new Date(filters.dateRange.end)))
          );
        }
      }

      // Order by creation date (newest first)
      console.log('Adding orderBy createdAt desc');
      q = query(q, orderBy('createdAt', 'desc'));

      // Pagination
      if (lastDoc) {
        console.log('Adding pagination with startAfter');
        q = query(q, startAfter(lastDoc));
      }
      q = query(q, limit(20));
      console.log('Final query created, executing...');

      const snapshot = await getDocs(q);
      console.log('Query executed successfully, docs count:', snapshot.docs.length);
      
      const enquiries = snapshot.docs.map(doc => this.mapDocumentToEnquiry(doc));
      const newLastDoc = snapshot.docs[snapshot.docs.length - 1];
      const hasMore = snapshot.docs.length === 20;

      console.log('Mapped enquiries:', enquiries.length, 'hasMore:', hasMore);

      return {
        enquiries,
        lastDoc: newLastDoc,
        hasMore
      };
    } catch (error) {
      console.error('Error fetching enquiries:', error);
      throw new Error('Failed to fetch enquiries');
    }
  }

  async getEnquiryById(id: string): Promise<Enquiry | null> {
    try {
      const enquiryRef = doc(this.firestore, this.collectionName, id);
      const enquiryDoc = await getDoc(enquiryRef);
      
      if (!enquiryDoc.exists()) {
        return null;
      }

      return this.mapDocumentToEnquiry(enquiryDoc);
    } catch (error) {
      console.error('Error fetching enquiry:', error);
      throw new Error('Failed to fetch enquiry');
    }
  }

  async createEnquiry(enquiryData: EnquiryFormData): Promise<string> {
    try {
      const now = Timestamp.now();
      const enquiryRef = collection(this.firestore, this.collectionName);
      
      const newEnquiry = {
        ...enquiryData,
        status: 'new' as EnquiryStatus,
        priority: 'medium' as const,
        tags: [],
        createdAt: now,
        updatedAt: now,
      };

      const docRef = await addDoc(enquiryRef, newEnquiry);
      return docRef.id;
    } catch (error) {
      console.error('Error creating enquiry:', error);
      throw new Error('Failed to create enquiry');
    }
  }

  async updateEnquiry(id: string, updateData: EnquiryUpdateData): Promise<void> {
    try {
      const enquiryRef = doc(this.firestore, this.collectionName, id);
      await updateDoc(enquiryRef, {
        ...updateData,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error updating enquiry:', error);
      throw new Error('Failed to update enquiry');
    }
  }

  async deleteEnquiry(id: string): Promise<void> {
    try {
      const enquiryRef = doc(this.firestore, this.collectionName, id);
      await deleteDoc(enquiryRef);
    } catch (error) {
      console.error('Error deleting enquiry:', error);
      throw new Error('Failed to delete enquiry');
    }
  }

  // ===== BULK OPERATIONS =====

  async bulkUpdateStatus(ids: string[], status: EnquiryStatus): Promise<void> {
    try {
      const updatePromises = ids.map(id => 
        updateDoc(doc(this.firestore, this.collectionName, id), {
          status,
          updatedAt: Timestamp.now(),
        })
      );
      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error bulk updating status:', error);
      throw new Error('Failed to bulk update status');
    }
  }

  async bulkAssign(ids: string[], assignedTo: string): Promise<void> {
    try {
      const updatePromises = ids.map(id => 
        updateDoc(doc(this.firestore, this.collectionName, id), {
          assignedTo,
          updatedAt: Timestamp.now(),
        })
      );
      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Error bulk assigning:', error);
      throw new Error('Failed to bulk assign enquiries');
    }
  }

  async bulkDelete(ids: string[]): Promise<void> {
    try {
      const deletePromises = ids.map(id => 
        deleteDoc(doc(this.firestore, this.collectionName, id))
      );
      await Promise.all(deletePromises);
    } catch (error) {
      console.error('Error bulk deleting:', error);
      throw new Error('Failed to bulk delete enquiries');
    }
  }

  // ===== STATISTICS =====

  async getEnquiryStats(): Promise<EnquiryStats> {
    try {
      const enquiriesRef = collection(this.firestore, this.collectionName);
      const snapshot = await getDocs(enquiriesRef);
      
      const enquiries = snapshot.docs.map(doc => this.mapDocumentToEnquiry(doc));
      
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

      const stats: EnquiryStats = {
        total: enquiries.length,
        new: enquiries.filter(e => e.status === 'new').length,
        read: enquiries.filter(e => e.status === 'read').length,
        replied: enquiries.filter(e => e.status === 'replied').length,
        closed: enquiries.filter(e => e.status === 'closed').length,
        thisWeek: enquiries.filter(e => new Date(e.createdAt) >= weekAgo).length,
        thisMonth: enquiries.filter(e => new Date(e.createdAt) >= monthAgo).length,
        byCategory: {} as Record<EnquiryCategory, number>,
        byPriority: { low: 0, medium: 0, high: 0 },
        averageResponseTime: 0
      };

      // Calculate category stats
      const categories: EnquiryCategory[] = ['General', 'Support', 'Sales', 'Technical', 'Billing', 'Course', 'Admission'];
      categories.forEach(category => {
        stats.byCategory[category] = enquiries.filter(e => e.category === category).length;
      });

      // Calculate priority stats
      enquiries.forEach(enquiry => {
        stats.byPriority[enquiry.priority]++;
      });

      // Calculate average response time
      const repliedEnquiries = enquiries.filter(e => e.status === 'replied' && e.response);
      if (repliedEnquiries.length > 0) {
        const totalResponseTime = repliedEnquiries.reduce((total, enquiry) => {
          const created = new Date(enquiry.createdAt);
          const responded = new Date(enquiry.response!.respondedAt);
          return total + (responded.getTime() - created.getTime());
        }, 0);
        stats.averageResponseTime = totalResponseTime / (repliedEnquiries.length * 1000 * 60 * 60); // Convert to hours
      }

      return stats;
    } catch (error) {
      console.error('Error fetching enquiry stats:', error);
      throw new Error('Failed to fetch enquiry statistics');
    }
  }

  // ===== SEARCH =====

  async searchEnquiries(searchTerm: string, filters?: EnquiryFilters): Promise<Enquiry[]> {
    try {
      // Note: Firestore doesn't support full-text search natively
      // This is a basic implementation - in production, consider using Algolia or similar
      const { enquiries } = await this.getEnquiries(filters);
      
      const searchLower = searchTerm.toLowerCase();
      return enquiries.filter(enquiry => 
        enquiry.name.toLowerCase().includes(searchLower) ||
        enquiry.email.toLowerCase().includes(searchLower) ||
        enquiry.subject?.toLowerCase().includes(searchLower) ||
        enquiry.message.toLowerCase().includes(searchLower) ||
        enquiry.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    } catch (error) {
      console.error('Error searching enquiries:', error);
      throw new Error('Failed to search enquiries');
    }
  }

  // ===== HELPER METHODS =====

  private mapDocumentToEnquiry(doc: QueryDocumentSnapshot<DocumentData> | any): Enquiry {
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name || '',
      email: data.email || '',
      phone: data.phone,
      subject: data.subject,
      category: data.category || 'General',
      message: data.message || '',
      status: data.status || 'new',
      priority: data.priority || 'medium',
      source: data.source || 'website',
      assignedTo: data.assignedTo,
      tags: data.tags || [],
      notes: data.notes,
      response: data.response,
      createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
      updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    };
  }
}
