import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Shield, LogOut } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

export const AdminIndicator = () => {
  const { isAuthenticated, logout } = useAdminAuth();

  if (!isAuthenticated) return null;

  return (
    <div className="flex items-center space-x-3">
      <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100 animate-pulse">
        <Shield className="w-3 h-3 mr-1" />
        🟢 Admin Mode
      </Badge>
      
      <Button
        onClick={logout}
        variant="ghost"
        size="sm"
        className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
      >
        <LogOut className="w-3 h-3 mr-1" />
        Logout
      </Button>
    </div>
  );
};