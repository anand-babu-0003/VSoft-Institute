"use client";

import { useState } from 'react';
import { useAuth, useFirestore } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function AuthDebug() {
  const [email, setEmail] = useState('test@example.com');
  const [password, setPassword] = useState('password123');
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  
  const auth = useAuth();
  const firestore = useFirestore();

  const testSignIn = async () => {
    if (!auth) {
      setResult('❌ Auth not initialized');
      return;
    }

    setLoading(true);
    setResult('Testing sign in...');

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setResult(`✅ Sign in successful! UID: ${userCredential.user.uid}`);
    } catch (error: any) {
      setResult(`❌ Sign in failed: ${error.code} - ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testSignUp = async () => {
    if (!auth || !firestore) {
      setResult('❌ Auth or Firestore not initialized');
      return;
    }

    setLoading(true);
    setResult('Testing sign up...');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Create user document
      await setDoc(doc(firestore, 'users', user.uid), {
        uid: user.uid,
        name: 'Test User',
        email: user.email,
        role: 'admin',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isActive: true,
      });

      setResult(`✅ Sign up successful! UID: ${user.uid}`);
    } catch (error: any) {
      setResult(`❌ Sign up failed: ${error.code} - ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testFirestore = async () => {
    if (!firestore) {
      setResult('❌ Firestore not initialized');
      return;
    }

    setLoading(true);
    setResult('Testing Firestore...');

    try {
      const testDoc = doc(firestore, 'test', 'connection');
      await setDoc(testDoc, { 
        message: 'Hello Firestore!', 
        timestamp: new Date().toISOString() 
      });
      
      const docSnap = await getDoc(testDoc);
      if (docSnap.exists()) {
        setResult('✅ Firestore connection successful!');
      } else {
        setResult('❌ Firestore document not found');
      }
    } catch (error: any) {
      setResult(`❌ Firestore test failed: ${error.code} - ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-royal-900">Firebase Authentication Debug</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@example.com"
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password123"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={testSignIn} disabled={loading}>
            Test Sign In
          </Button>
          <Button onClick={testSignUp} disabled={loading}>
            Test Sign Up
          </Button>
          <Button onClick={testFirestore} disabled={loading}>
            Test Firestore
          </Button>
        </div>

        {result && (
          <Alert>
            <AlertDescription className="font-mono text-sm">
              {result}
            </AlertDescription>
          </Alert>
        )}

        <div className="text-sm text-royal-600">
          <p><strong>Auth Status:</strong> {auth ? '✅ Initialized' : '❌ Not initialized'}</p>
          <p><strong>Firestore Status:</strong> {firestore ? '✅ Initialized' : '❌ Not initialized'}</p>
          <p><strong>Current User:</strong> {auth?.currentUser ? auth.currentUser.email : 'None'}</p>
        </div>
      </CardContent>
    </Card>
  );
}
