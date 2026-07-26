import React from 'react';
import { Loader2, Crown, ShieldOff, UserCheck, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { AdminUser } from '@/hooks/useAdmin';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface AdminUsersTableProps {
  users: AdminUser[];
  currentUserId: string;
  adminUserIds: string[];
  promotingId: string | null;
  removingId: string | null;
  onPromote: (userId: string) => void;
  onRemoveAdmin: (userId: string) => void;
  fetchingUsers: boolean;
}

export const AdminUsersTable: React.FC<AdminUsersTableProps> = ({
  users,
  currentUserId,
  adminUserIds,
  promotingId,
  removingId,
  onPromote,
  onRemoveAdmin,
  fetchingUsers,
}) => {
  if (fetchingUsers) {
    return (
      <div className="p-8 text-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        No users found
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Role</TableHead>
            <TableHead className="text-right">Balance</TableHead>
            <TableHead className="text-right">Invested</TableHead>
            <TableHead className="text-right">Holdings</TableHead>
            <TableHead className="text-right">Trades</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((u) => {
            const isAdminUser = adminUserIds.includes(u.id);
            const isCurrentUser = u.id === currentUserId;
            const isActive = u.trades_count > 0;

            return (
              <TableRow key={u.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{u.full_name || 'Unknown'}</p>
                    <p className="text-sm text-muted-foreground">{u.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  {isActive ? (
                    <Badge variant="default" className="bg-gain/20 text-gain border-gain/30 gap-1">
                      <UserCheck className="w-3 h-3" />
                      Active
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="gap-1">
                      <UserX className="w-3 h-3" />
                      Inactive
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {isAdminUser ? (
                    <Badge variant="destructive" className="gap-1">
                      <Crown className="w-3 h-3" />
                      Admin
                    </Badge>
                  ) : (
                    <Badge variant="outline">User</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right font-mono">
                  ₹{u.balance.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-right font-mono">
                  ₹{u.total_invested.toLocaleString('en-IN')}
                </TableCell>
                <TableCell className="text-right font-mono">
                  {u.portfolio_count}
                </TableCell>
                <TableCell className="text-right font-mono">
                  {u.trades_count}
                </TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {format(new Date(u.created_at), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex gap-2 justify-end">
                    {isAdminUser ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onRemoveAdmin(u.id)}
                        disabled={removingId === u.id || isCurrentUser}
                        className="gap-1 text-destructive hover:text-destructive border-destructive/30 hover:bg-destructive/10"
                      >
                        {removingId === u.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <ShieldOff className="w-3 h-3" />
                        )}
                        Remove Admin
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onPromote(u.id)}
                        disabled={promotingId === u.id}
                        className="gap-1"
                      >
                        {promotingId === u.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Crown className="w-3 h-3" />
                        )}
                        Make Admin
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
