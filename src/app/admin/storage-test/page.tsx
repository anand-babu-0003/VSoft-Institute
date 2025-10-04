"use client";

import { useState } from 'react';
import { useStorage } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, Loader2, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function StorageTestPage() {
  const storage = useStorage();
  const { toast } = useToast();
  const [isTesting, setIsTesting] = useState(false);
  const [testResults, setTestResults] = useState<string[]>([]);

  const addResult = (message: string, isError = false) => {
    setTestResults(prev => [...prev, `${isError ? '❌' : '✅'} ${message}`]);
  };

  const testStorageConnection = async () => {
    setIsTesting(true);
    setTestResults([]);
    
    try {
      addResult('Starting Firebase Storage test...');
      
      // Test 1: Check if storage is available
      if (!storage) {
        addResult('Firebase Storage is not initialized', true);
        return;
      }
      addResult('Firebase Storage instance is available');

      // Test 2: Check storage bucket
      try {
        const testRef = storage.ref('test-connection.txt');
        addResult('Storage bucket reference created successfully');
      } catch (error) {
        addResult(`Storage bucket error: ${error}`, true);
        return;
      }

      // Test 3: Test file upload (small text file)
      try {
        const testContent = 'Firebase Storage test file';
        const testBlob = new Blob([testContent], { type: 'text/plain' });
        const testFileName = `test-${Date.now()}.txt`;
        const testRef = storage.ref(`test-uploads/${testFileName}`);
        
        addResult('Attempting to upload test file...');
        const snapshot = await testRef.put(testBlob);
        addResult('Test file uploaded successfully');

        // Test 4: Test file download
        const downloadURL = await snapshot.ref.getDownloadURL();
        addResult('Download URL generated successfully');

        // Test 5: Clean up test file
        await snapshot.ref.delete();
        addResult('Test file cleaned up successfully');

        addResult('🎉 All Firebase Storage tests passed!');
        toast({
          title: "Storage Test Successful",
          description: "Firebase Storage is working correctly.",
        });

      } catch (error) {
        addResult(`Upload test failed: ${error}`, true);
        toast({
          title: "Storage Test Failed",
          description: `Error: ${error}`,
          variant: "destructive",
        });
      }

    } catch (error) {
      addResult(`Test failed: ${error}`, true);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-royal-900 flex items-center gap-3">
              <Upload className="h-8 w-8 text-royal-600" />
              Firebase Storage Test
            </CardTitle>
            <CardDescription className="text-lg">
              Test Firebase Storage configuration and connectivity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Storage Status */}
              <div className="p-4 rounded-lg border-2 border-royal-200">
                <h3 className="font-semibold text-royal-900 mb-2">Storage Status</h3>
                <div className="flex items-center gap-2">
                  {storage ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-green-700">Firebase Storage is initialized</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-red-600" />
                      <span className="text-red-700">Firebase Storage is not available</span>
                    </>
                  )}
                </div>
                {storage && (
                  <p className="text-sm text-royal-600 mt-2">
                    Bucket: {storage.app.options.storageBucket || 'Not configured'}
                  </p>
                )}
              </div>

              {/* Test Button */}
              <Button 
                onClick={testStorageConnection}
                disabled={isTesting}
                className="bg-royal-600 hover:bg-royal-700 text-white"
              >
                {isTesting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Testing Storage...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Run Storage Test
                  </>
                )}
              </Button>

              {/* Test Results */}
              {testResults.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Test Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
                      {testResults.map((result, index) => (
                        <div key={index} className="mb-1">
                          {result}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Configuration Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Configuration Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p><strong>Project ID:</strong> studio-1044145669-807e5</p>
                    <p><strong>Storage Bucket:</strong> studio-1044145669-807e5.firebasestorage.app</p>
                    <p><strong>Auth Domain:</strong> studio-1044145669-807e5.firebaseapp.com</p>
                    <p><strong>Database URL:</strong> https://studio-1044145669-807e5-default-rtdb.firebaseio.com</p>
                    <p><strong>Measurement ID:</strong> G-8KFLSN6VYV</p>
                  </div>
                </CardContent>
              </Card>

              {/* Troubleshooting */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Troubleshooting</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p><strong>If storage is not available:</strong></p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Check if Firebase Storage is enabled in the Firebase Console</li>
                      <li>Verify the storageBucket is correctly set in firebase config</li>
                      <li>Ensure Firebase project has Storage rules configured</li>
                      <li>Check browser console for additional error details</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
