import React from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Hardcoding role to 'admin' for this route group
  return (
    <DashboardLayout role="admin">
      {children}
    </DashboardLayout>
  );
}
