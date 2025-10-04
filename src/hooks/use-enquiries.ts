import { useState, useEffect, useCallback, useMemo } from 'react';
import { useFirestore } from '@/firebase';
import { EnquiryService } from '@/lib/services/enquiry-service';
import { 
  Enquiry, 
  EnquiryFilters, 
  EnquiryStats, 
  EnquiryFormData, 
  EnquiryUpdateData 
} from '@/lib/types/enquiry';
import { useToast } from '@/hooks/use-toast';

export function useEnquiries(filters?: EnquiryFilters) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [service, setService] = useState<EnquiryService | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [lastDoc, setLastDoc] = useState<any>(null);

  useEffect(() => {
    if (firestore) {
      setService(new EnquiryService(firestore));
    }
  }, [firestore]);

  const fetchEnquiries = useCallback(async (reset = false) => {
    if (!service) {
      console.log('No service available for fetchEnquiries');
      return;
    }

    console.log('Fetching enquiries with filters:', filters);
    setLoading(true);
    setError(null);

    try {
      const result = await service.getEnquiries(filters, reset ? undefined : lastDoc);
      console.log('Enquiries fetched successfully:', result.enquiries.length, 'enquiries');
      
      if (reset) {
        setEnquiries(result.enquiries);
      } else {
        setEnquiries(prev => [...prev, ...result.enquiries]);
      }
      
      setLastDoc(result.lastDoc);
      setHasMore(result.hasMore);
    } catch (err) {
      console.error('Error fetching enquiries:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch enquiries';
      setError(errorMessage);
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [service, filters, lastDoc, toast]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchEnquiries(false);
    }
  }, [loading, hasMore, fetchEnquiries]);

  const refresh = useCallback(() => {
    setLastDoc(null);
    setHasMore(true);
    fetchEnquiries(true);
  }, [fetchEnquiries]);

  // Initial fetch when service is available
  useEffect(() => {
    if (service) {
      console.log('EnquiryService initialized, fetching enquiries...');
      setLoading(true);
      setError(null);
      setEnquiries([]);
      setLastDoc(null);
      setHasMore(true);
      fetchEnquiries(true);
    } else {
      console.log('EnquiryService not available yet, waiting...');
    }
  }, [service]);

  // Refetch when filters change
  useEffect(() => {
    if (service) {
      setLoading(true);
      setError(null);
      setEnquiries([]);
      setLastDoc(null);
      setHasMore(true);
      fetchEnquiries(true);
    }
  }, [filters]);

  return {
    enquiries,
    loading,
    error,
    hasMore,
    refresh,
    loadMore,
  };
}

export function useEnquiryStats() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [service, setService] = useState<EnquiryService | null>(null);
  const [stats, setStats] = useState<EnquiryStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (firestore) {
      setService(new EnquiryService(firestore));
    }
  }, [firestore]);

  const fetchStats = useCallback(async () => {
    if (!service) return;

    setLoading(true);
    setError(null);

    try {
      const statsData = await service.getEnquiryStats();
      setStats(statsData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch statistics';
      setError(errorMessage);
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  useEffect(() => {
    if (service) {
      fetchStats();
    }
  }, [service, fetchStats]);

  return {
    stats,
    loading,
    error,
    refresh: fetchStats,
  };
}

export function useEnquiryActions() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [service, setService] = useState<EnquiryService | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (firestore) {
      setService(new EnquiryService(firestore));
    }
  }, [firestore]);

  const createEnquiry = useCallback(async (enquiryData: EnquiryFormData): Promise<string | null> => {
    if (!service) return null;

    setLoading(true);
    try {
      const id = await service.createEnquiry(enquiryData);
      toast({
        title: 'Success',
        description: 'Enquiry submitted successfully!',
      });
      return id;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create enquiry';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return null;
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  const updateEnquiry = useCallback(async (id: string, updateData: EnquiryUpdateData): Promise<boolean> => {
    if (!service) return false;

    setLoading(true);
    try {
      await service.updateEnquiry(id, updateData);
      toast({
        title: 'Success',
        description: 'Enquiry updated successfully!',
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update enquiry';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  const deleteEnquiry = useCallback(async (id: string): Promise<boolean> => {
    if (!service) return false;

    setLoading(true);
    try {
      await service.deleteEnquiry(id);
      toast({
        title: 'Success',
        description: 'Enquiry deleted successfully!',
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete enquiry';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  const bulkUpdateStatus = useCallback(async (ids: string[], status: Enquiry['status']): Promise<boolean> => {
    if (!service) return false;

    setLoading(true);
    try {
      await service.bulkUpdateStatus(ids, status);
      toast({
        title: 'Success',
        description: `${ids.length} enquiries updated successfully!`,
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update enquiries';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  const bulkAssign = useCallback(async (ids: string[], assignedTo: string): Promise<boolean> => {
    if (!service) return false;

    setLoading(true);
    try {
      await service.bulkAssign(ids, assignedTo);
      toast({
        title: 'Success',
        description: `${ids.length} enquiries assigned successfully!`,
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to assign enquiries';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  const bulkDelete = useCallback(async (ids: string[]): Promise<boolean> => {
    if (!service) return false;

    setLoading(true);
    try {
      await service.bulkDelete(ids);
      toast({
        title: 'Success',
        description: `${ids.length} enquiries deleted successfully!`,
      });
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete enquiries';
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    } finally {
      setLoading(false);
    }
  }, [service, toast]);

  return {
    createEnquiry,
    updateEnquiry,
    deleteEnquiry,
    bulkUpdateStatus,
    bulkAssign,
    bulkDelete,
    loading,
  };
}

export function useEnquirySearch(searchTerm: string, filters?: EnquiryFilters) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [service, setService] = useState<EnquiryService | null>(null);
  const [results, setResults] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (firestore) {
      setService(new EnquiryService(firestore));
    }
  }, [firestore]);

  const search = useCallback(async () => {
    if (!service || !searchTerm.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const searchResults = await service.searchEnquiries(searchTerm, filters);
      setResults(searchResults);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to search enquiries';
      setError(errorMessage);
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [service, searchTerm, filters, toast]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      search();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [search]);

  return {
    results,
    loading,
    error,
    search,
  };
}
