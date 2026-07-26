import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { useAdmin } from '@/hooks/useAdmin';
import { AdminStatsCards } from '@/components/admin/AdminStatsCards';
import { AdminUsersTable } from '@/components/admin/AdminUsersTable';
import { Loader2, Shield, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Admin: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: adminLoading, users, adminUserIds, fetchingUsers, fetchAllUsers, promoteToAdmin, removeAdmin } = useAdmin();
  const { toast } = useToast();
  const [promoting, setPromoting] = useState<string | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    if (isAdmin) {
      fetchAllUsers();
    }
  }, [isAdmin, fetchAllUsers]);

  if (authLoading || adminLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background trading-grid">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 md:pt-20 pb-8">
          <div className="glass-card p-8 text-center max-w-md mx-auto">
            <Shield className="w-16 h-16 text-loss mx-auto mb-4" />
            <h1 className="text-2xl font-mono font-bold mb-2">Access Denied</h1>
            <p className="text-muted-foreground">You don't have admin privileges.</p>
          </div>
        </main>
      </div>
    );
  }

  const handlePromote = async (userId: string) => {
    setPromoting(userId);
    const result = await promoteToAdmin(userId);
    if (result.success) {
      toast({ title: 'User promoted to admin' });
    } else {
      toast({ title: 'Failed to promote user', description: result.error, variant: 'destructive' });
    }
    setPromoting(null);
  };

  const handleRemoveAdmin = async (userId: string) => {
    setRemoving(userId);
    const result = await removeAdmin(userId);
    if (result.success) {
      toast({ title: 'Admin role removed' });
    } else {
      toast({ title: 'Failed to remove admin', description: result.error, variant: 'destructive' });
    }
    setRemoving(null);
  };

  return (
    <div className="min-h-screen bg-background trading-grid">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 md:pt-20 pb-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-mono font-bold flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">Manage users and view platform statistics</p>
          </div>
          <Button onClick={fetchAllUsers} disabled={fetchingUsers} variant="outline" className="gap-2">
            <RefreshCw className={`w-4 h-4 ${fetchingUsers ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        <AdminStatsCards users={users} />

        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-border/50">
            <h2 className="font-mono font-bold text-lg">All Users</h2>
          </div>
          <AdminUsersTable
            users={users}
            currentUserId={user.id}
            adminUserIds={adminUserIds}
            promotingId={promoting}
            removingId={removing}
            onPromote={handlePromote}
            onRemoveAdmin={handleRemoveAdmin}
            fetchingUsers={fetchingUsers}
          />
        </div>
      </main>
    </div>
  );
};

export default Admin;
