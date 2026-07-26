import React from 'react';
import { Users, Wallet, TrendingUp, Calendar, UserCheck } from 'lucide-react';
import { AdminUser } from '@/hooks/useAdmin';

interface AdminStatsCardsProps {
  users: AdminUser[];
}

export const AdminStatsCards: React.FC<AdminStatsCardsProps> = ({ users }) => {
  const totalBalance = users.reduce((sum, u) => sum + u.balance, 0);
  const totalInvested = users.reduce((sum, u) => sum + u.total_invested, 0);
  const activeUsers = users.filter(u => u.trades_count > 0).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Total Users</p>
            <p className="font-mono font-bold text-xl">{users.length}</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gain/20 flex items-center justify-center">
            <UserCheck className="w-5 h-5 text-gain" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Active Users</p>
            <p className="font-mono font-bold text-xl">{activeUsers}</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gain/20 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-gain" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Total Balance</p>
            <p className="font-mono font-bold text-xl">₹{totalBalance.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Total Invested</p>
            <p className="font-mono font-bold text-xl">₹{totalInvested.toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Platform P/L</p>
            <p className={`font-mono font-bold text-xl ${totalBalance + totalInvested > users.length * 100000 ? 'text-gain' : 'text-loss'}`}>
              ₹{((totalBalance + totalInvested) - (users.length * 100000)).toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
