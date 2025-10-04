"use client";

import { useState, useEffect } from 'react';
import { useFirestore } from '@/firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function EnquiriesDebugPage() {
  const firestore = useFirestore();
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testEnquiriesQuery = async () => {
    if (!firestore) {
      setError('Firestore not available');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('Testing enquiries query...');
      
      // Simple query without filters
      const enquiriesRef = collection(firestore, 'enquiries');
      const q = query(enquiriesRef, orderBy('createdAt', 'desc'), limit(10));
      
      console.log('Executing query...');
      const snapshot = await getDocs(q);
      
      console.log('Query executed, docs count:', snapshot.docs.length);
      
      const enquiriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      setEnquiries(enquiriesData);
      console.log('Enquiries data:', enquiriesData);
      
    } catch (err: any) {
      console.error('Error testing enquiries query:', err);
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const testWithFilters = async () => {
    if (!firestore) {
      setError('Firestore not available');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('Testing enquiries query with filters...');
      
      // Query with status filter
      const enquiriesRef = collection(firestore, 'enquiries');
      const q = query(
        enquiriesRef, 
        orderBy('status', 'asc'),
        orderBy('createdAt', 'desc'),
        limit(10)
      );
      
      console.log('Executing filtered query...');
      const snapshot = await getDocs(q);
      
      console.log('Filtered query executed, docs count:', snapshot.docs.length);
      
      const enquiriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      setEnquiries(enquiriesData);
      console.log('Filtered enquiries data:', enquiriesData);
      
    } catch (err: any) {
      console.error('Error testing filtered enquiries query:', err);
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-3xl font-bold">Enquiries Debug Page</h1>
      
      <div className="flex gap-4">
        <Button onClick={testEnquiriesQuery} disabled={loading}>
          {loading ? 'Testing...' : 'Test Simple Query'}
        </Button>
        <Button onClick={testWithFilters} disabled={loading}>
          {loading ? 'Testing...' : 'Test Filtered Query'}
        </Button>
      </div>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-700">{error}</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Query Results</CardTitle>
          <CardDescription>
            Found {enquiries.length} enquiries
          </CardDescription>
        </CardHeader>
        <CardContent>
          {enquiries.length > 0 ? (
            <div className="space-y-4">
              {enquiries.map((enquiry) => (
                <div key={enquiry.id} className="border p-4 rounded">
                  <h3 className="font-semibold">{enquiry.name}</h3>
                  <p className="text-sm text-gray-600">{enquiry.email}</p>
                  <p className="text-sm">Status: {enquiry.status}</p>
                  <p className="text-sm">Category: {enquiry.category}</p>
                  <p className="text-sm">Created: {enquiry.createdAt}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No enquiries found</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
