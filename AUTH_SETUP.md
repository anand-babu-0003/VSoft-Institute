# Authentication Setup Guide

This guide will help you set up authentication for the VSoft Institute admin panel.

## Quick Start

1. **Create an Admin Account**
   - Go to `/login` in your browser
   - Click "Create Account" 
   - Enter your email and password
   - Complete the registration

2. **Grant Admin Privileges**
   - Go to `/setup` in your browser
   - Enter the email address you used to create the account
   - Click "Grant Admin Access"

3. **Access Admin Panel**
   - Go to `/admin` in your browser
   - You should now have full access to the admin dashboard

## Features

### Authentication System
- **Email/Password Login**: Secure authentication using Firebase Auth
- **User Registration**: Create new admin accounts
- **Session Management**: Persistent login sessions
- **Sign Out**: Secure logout functionality

### Admin Protection
- **Route Protection**: Admin routes require authentication
- **Role-Based Access**: Only users with admin privileges can access admin features
- **User Profile**: View current user info and sign out

### Security
- **Firestore Rules**: Proper security rules for all collections
- **Admin Role Management**: Secure admin role assignment
- **Input Validation**: Form validation and error handling

## File Structure

```
src/components/auth/
├── auth-form.tsx          # Login/Register form
├── auth-guard.tsx         # Route protection component
├── user-profile.tsx       # User profile dropdown
└── admin-setup.tsx        # Admin role assignment

src/app/
├── login/page.tsx         # Login page
└── setup/page.tsx         # Admin setup page
```

## Security Rules

The Firestore security rules have been updated to:
- Allow public read access to most collections
- Require admin authentication for write operations
- Protect user profiles and admin roles
- Allow authenticated users to create admin roles during setup

## Troubleshooting

### "Missing or insufficient permissions" Error
This error occurs when trying to access admin features without proper authentication. Make sure to:
1. Create an account at `/login`
2. Grant admin privileges at `/setup`
3. Sign in with the admin account

### Authentication Not Working
Check that:
1. Firebase Auth is properly configured
2. The user is signed in
3. The user has admin privileges in the `roles_admin` collection

### Admin Setup Not Working
Ensure that:
1. You're signed in when accessing `/setup`
2. The email address matches exactly
3. The user account was created before granting admin privileges

## Next Steps

After setting up authentication, you can:
- Manage courses, instructors, and content
- Configure site settings
- View and respond to enquiries
- Customize the website appearance

For more detailed information, refer to the main documentation.
