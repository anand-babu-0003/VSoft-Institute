"use client";

import { UserManagement } from '@/components/admin/UserManagement';

export default function AdminUsersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
      <div className="flex-1 space-y-8 p-6 md:p-8">
        <UserManagement />
      </div>
    </div>
  );
}
