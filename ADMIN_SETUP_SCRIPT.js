// Admin Setup Script
// Run this in your browser console to add yourself to the admin roles collection

// Step 1: Get your Firebase instance
const firebase = window.firebase || window.firebaseApp;

if (!firebase) {
  console.error('Firebase not found. Make sure you are on a page that loads Firebase.');
} else {
  // Step 2: Get your current user
  const user = firebase.auth().currentUser;
  
  if (!user) {
    console.error('No user logged in. Please log in first.');
  } else {
    console.log('Current user:', user.email, user.uid);
    
    // Step 3: Add yourself to admin roles
    const adminData = {
      uid: user.uid,
      email: user.email,
      createdAt: new Date().toISOString(),
      assignedBy: 'console-script'
    };
    
    firebase.firestore().collection('roles_admin').doc(user.uid).set(adminData)
      .then(() => {
        console.log('✅ Successfully added to admin roles!');
        console.log('You now have admin permissions.');
        console.log('Refresh the page to see the changes.');
      })
      .catch((error) => {
        console.error('❌ Error adding to admin roles:', error);
        console.log('You may need to manually add this to Firestore:');
        console.log('Collection: roles_admin');
        console.log('Document ID:', user.uid);
        console.log('Data:', adminData);
      });
  }
}

// Alternative: Manual Firestore Console Instructions
console.log(`
📋 MANUAL SETUP INSTRUCTIONS:

1. Go to Firebase Console: https://console.firebase.google.com
2. Select your project
3. Go to Firestore Database
4. Click "Start collection" or navigate to existing collection
5. Collection ID: roles_admin
6. Document ID: Fy0uh8hKDSXz0RMQA4zkgf5JcgY2
7. Add these fields:
   - uid: Fy0uh8hKDSXz0RMQA4zkgf5JcgY2
   - email: basumgarianand109@gmail.com
   - createdAt: 2024-01-15T00:00:00.000Z
   - assignedBy: manual-setup

After adding this document, refresh your app and the permissions error should be resolved.
`);
