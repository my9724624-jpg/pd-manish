import React from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { AdminLayout } from '../../components/admin/AdminLayout';

export const AdminSettings: React.FC = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
          <p className="text-white-glass">Manage system configuration and preferences</p>
        </div>

        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-4">System Settings</h2>
          <div className="text-white-glass">
            <p>Settings management coming soon...</p>
          </div>
        </GlassCard>
      </div>
    </AdminLayout>
  );
};