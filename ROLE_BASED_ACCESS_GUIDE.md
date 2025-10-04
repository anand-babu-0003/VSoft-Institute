# Role-Based Access Control (RBAC) Guide

## Overview
This document explains the comprehensive role-based access control system implemented in the VSoft Institute application. The system allows users to be assigned different roles (Admin, Instructor, Student) and automatically grants appropriate permissions based on their assigned role.

## Role Assignment System

### Admin User
- **User ID**: `Fy0uh8hKDSXz0RMQA4zkgf5JcgY2`
- **Capabilities**: 
  - Can assign any role to any user
  - Full system access
  - Can manage all content and users

### Role Assignment Process
1. Admin logs in with the specific admin user ID
2. Navigates to `/admin/users` (User Management)
3. Sees role dropdown for each user
4. Selects new role from dropdown
5. Role change is applied immediately
6. User's permissions update in real-time

## Role Definitions

### Admin Role
**Permissions:**
- Full system access
- Can manage all users, courses, instructors, blog posts
- Can assign roles to other users
- Can access all admin panels and settings
- Can create, read, update, delete any content

**Firestore Access:**
- All collections: `create, read, update, delete`
- User management: Full access
- Role assignment: Can modify `user_roles` collection

### Instructor Role
**Permissions:**
- Can create and manage courses
- Can create and manage blog posts
- Can view and manage student enrollments
- Can create assignments and grade submissions
- Can access instructor dashboard
- Can update their own profile

**Firestore Access:**
- Courses: `create, read, update, delete`
- Blog Posts: `create, read, update, delete` (own posts)
- Instructors: `read, update` (own profile)
- Users: `read, list` (for student management)
- Enrollments: `create, read, update, delete`
- Assignments: `create, read, update, delete`
- Submissions: `create, read, update, delete`

### Student Role
**Permissions:**
- Can view courses and enroll
- Can view blog posts
- Can view instructor profiles
- Can submit assignments
- Can access student dashboard
- Can update their own profile

**Firestore Access:**
- Courses: `read`
- Blog Posts: `read`
- Instructors: `read`
- Users: `read` (own profile only)
- Enrollments: `create, read` (own enrollments)
- Assignments: `read`
- Submissions: `create, read` (own submissions)

## Firestore Security Rules

### Core Functions
```javascript
// Get user's role from user_roles collection
function getUserRole() {
  return exists(/databases/$(database)/documents/user_roles/$(request.auth.uid)) ? 
         get(/databases/$(database)/documents/user_roles/$(request.auth.uid)).data.role : null;
}

// Check if user is admin
function isAdmin() {
  return exists(/databases/$(database)/documents/roles_admin/$(request.auth.uid)) || 
         request.auth.uid == "Fy0uh8hKDSXz0RMQA4zkgf5JcgY2" || 
         getUserRole() == "admin";
}

// Check if user is instructor
function isInstructor() {
  return getUserRole() == "instructor";
}

// Check if user is student
function isStudent() {
  return getUserRole() == "student";
}

// Check if user has any valid role
function hasValidRole() {
  return isAdmin() || isInstructor() || isStudent();
}
```

### Collection-Specific Rules

#### Courses Collection
```javascript
match /courses/{courseId} {
  allow get, list: if true;  // Public read
  allow create, update, delete: if isAdminOrInstructor();
  allow read: if isStudent();
}
```

#### Users Collection
```javascript
match /users/{userId} {
  allow get: if isOwner(userId) || isAdmin() || (isInstructor() && isOwner(userId));
  allow list: if isAdmin() || isInstructor();
  allow create: if isOwner(userId) || isAdmin();
  allow update: if isOwner(userId) || isAdmin() || (isInstructor() && isOwner(userId));
  allow delete: if isAdmin();
  allow read: if isStudent() && isOwner(userId);
}
```

#### Blog Posts Collection
```javascript
match /blog_posts/{blogPostId} {
  allow get, list: if true;  // Public read
  allow create: if isAdminOrInstructor();
  allow update, delete: if isAdmin() || (isInstructor() && isOwner(resource.data.authorId));
  allow read: if isStudent();
}
```

## Implementation Details

### User Management Service
- `updateUserRole(uid, newRole, assignedBy)`: Updates user role in both `users` and `user_roles` collections
- Creates audit trail with `assignedBy` and `assignedAt` fields
- Updates user document with new role

### Authentication Context
- `refreshUserData()`: Refreshes user data when role changes
- Real-time role updates without re-login
- Automatic permission updates

### Role Assignment Interface
- Admin-only role dropdown in user management table
- Visual indicators showing role assignment capabilities
- Real-time UI updates after role changes

## Testing Role Assignment

### Test Page
Navigate to `/admin/role-assignment-test` to test the role assignment functionality:

1. **Admin User Detection**: Verifies admin user access
2. **Role Assignment Tests**: Test changing roles for different users
3. **Real-time Updates**: Verify immediate permission changes
4. **User List**: View all users and their current roles

### Test Scenarios
1. **Admin → Student**: Test admin user changing to student role
2. **Student → Instructor**: Test student being promoted to instructor
3. **Instructor → Admin**: Test instructor being promoted to admin
4. **Permission Verification**: Verify each role has correct access

## Security Considerations

### Role Validation
- All role checks go through Firestore security rules
- No client-side role validation (server-side only)
- Role changes are logged with audit trail

### Permission Inheritance
- Users automatically get permissions based on assigned role
- No manual permission management required
- Role changes take effect immediately

### Admin Privileges
- Only specific admin user can assign roles
- Role assignment is logged and auditable
- Admin privileges cannot be escalated by regular users

## Troubleshooting

### Common Issues
1. **"Missing or insufficient permissions"**: Check if user has valid role in `user_roles` collection
2. **Role not updating**: Verify `refreshUserData()` is called after role change
3. **Access denied**: Check Firestore rules match user's assigned role

### Debug Steps
1. Check user's role in `user_roles` collection
2. Verify Firestore rules are deployed
3. Check browser console for authentication errors
4. Use test page to verify role assignment functionality

## Future Enhancements

### Planned Features
1. **Role Hierarchy**: Define role inheritance and permissions
2. **Custom Permissions**: Granular permission control
3. **Role Templates**: Predefined role configurations
4. **Bulk Role Assignment**: Assign roles to multiple users
5. **Role History**: Track role changes over time

### Scalability
- Rules are optimized for performance
- Minimal database reads for role checks
- Cached role information in authentication context
- Efficient permission validation

This role-based access control system provides a secure, scalable, and user-friendly way to manage permissions across the VSoft Institute application.
