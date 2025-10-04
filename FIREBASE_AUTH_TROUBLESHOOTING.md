# Firebase Authentication Troubleshooting Guide

## Current Error: `auth/invalid-credential`

This error typically occurs due to one of the following issues:

### 1. **Email/Password Authentication Not Enabled**

**Solution:**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: `studio-1044145669-807e5`
3. Navigate to **Authentication** → **Sign-in method**
4. Enable **Email/Password** provider
5. Click **Save**

### 2. **No Users Exist in Firebase Auth**

**Solution:**
1. Go to Firebase Console → **Authentication** → **Users**
2. Click **Add user** to create a test user
3. Or use the debug page at `/debug/auth` to create users programmatically

### 3. **Firebase Project Configuration Issues**

**Check your Firebase config:**
```javascript
// src/firebase/config.ts
export const firebaseConfig = {
  "projectId": "studio-1044145669-807e5",
  "appId": "1:936590489619:web:41409df9ef4a3bb06b27e6",
  "apiKey": "AIzaSyCSxqlUragI9rejRwffNQalLC8juKw3d_Q",
  "authDomain": "studio-1044145669-807e5.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "936590489619"
};
```

### 4. **Test Authentication**

**Use the debug page:**
1. Navigate to `http://localhost:9002/debug/auth`
2. Test sign up with a new email/password
3. Test sign in with existing credentials
4. Check Firestore connection

### 5. **Common Error Codes**

| Error Code | Meaning | Solution |
|------------|---------|----------|
| `auth/invalid-credential` | Invalid email/password | Check credentials or enable Email/Password auth |
| `auth/user-not-found` | User doesn't exist | Create user or check email |
| `auth/wrong-password` | Incorrect password | Reset password or check credentials |
| `auth/too-many-requests` | Too many failed attempts | Wait and try again |
| `auth/network-request-failed` | Network error | Check internet connection |

### 6. **Quick Fix Steps**

1. **Enable Email/Password Authentication:**
   - Firebase Console → Authentication → Sign-in method
   - Enable Email/Password
   - Save

2. **Create a test admin user:**
   - Firebase Console → Authentication → Users
   - Add user with email: `admin@vsoft.com`
   - Password: `admin123`

3. **Test the login:**
   - Go to `/admin/login`
   - Use the test credentials
   - Should redirect to `/admin/dashboard`

### 7. **Debug Information**

**Check browser console for:**
- Firebase initialization errors
- Network request failures
- Authentication state changes

**Check Firebase Console for:**
- Authentication logs
- User creation/authentication attempts
- Security rules violations

### 8. **Alternative: Use Firebase CLI**

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Set project
firebase use studio-1044145669-807e5

# Deploy security rules
firebase deploy --only firestore:rules

# Deploy indexes
firebase deploy --only firestore:indexes
```

## Next Steps

1. **Enable Email/Password Authentication** in Firebase Console
2. **Create a test admin user** manually
3. **Test login** at `/admin/login`
4. **Use debug page** at `/debug/auth` for troubleshooting
5. **Check browser console** for detailed error messages

## Support

If issues persist:
1. Check Firebase Console for authentication logs
2. Verify project configuration
3. Test with a fresh browser session
4. Check network connectivity
