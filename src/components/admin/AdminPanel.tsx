import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { X, Settings, Plus, Trash2, Shield, LogOut, FileText, Volume2, Heart } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  sectionType: 'insights' | 'audio' | 'welfare' | null;
}

export const AdminPanel = ({ isOpen, onClose, sectionType }: AdminPanelProps) => {
  const { logout } = useAdminAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = () => {
    logout();
    onClose();
  };

  const getSectionConfig = () => {
    switch (sectionType) {
      case 'insights':
        return {
          title: 'Islamic Insights',
          icon: FileText,
          color: 'insights-primary',
          bgColor: 'insights-light',
          description: 'Manage articles and publications'
        };
      case 'audio':
        return {
          title: 'Audio Library',
          icon: Volume2,
          color: 'audio-primary',
          bgColor: 'audio-light',
          description: 'Manage speakers and audio tracks'
        };
      case 'welfare':
        return {
          title: 'Welfare Projects',
          icon: Heart,
          color: 'welfare-primary',
          bgColor: 'welfare-light',
          description: 'Manage community welfare projects'
        };
      default:
        return {
          title: 'Admin Panel',
          icon: Settings,
          color: 'primary',
          bgColor: 'background',
          description: 'Administrative controls'
        };
    }
  };

  const config = getSectionConfig();
  const IconComponent = config.icon;

  const handleAddContent = async () => {
    setIsLoading(true);
    // Simulate action
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  const handleDeleteContent = async () => {
    setIsLoading(true);
    // Simulate action
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-background border-2 border-blue-500 shadow-2xl">
        <DialogHeader className="relative pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} 
                   style={{ backgroundColor: `hsl(var(--${config.color}) / 0.1)` }}>
                <IconComponent className="w-5 h-5" style={{ color: `hsl(var(--${config.color}))` }} />
              </div>
              <div>
                <DialogTitle className="text-lg font-semibold text-foreground">
                  {config.title}
                </DialogTitle>
                <p className="text-sm text-muted-foreground">
                  {config.description}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100">
                <Shield className="w-3 h-3 mr-1" />
                Admin Mode
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-8 w-8 p-0 hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Admin Controls */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-medium text-foreground">Content Management</h3>
              <Badge variant="outline" className="text-xs">
                {sectionType?.toUpperCase()}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleAddContent}
                disabled={isLoading}
                className="h-12 flex flex-col items-center justify-center space-y-1 bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
                <span className="text-xs">Add Content</span>
              </Button>
              
              <Button
                onClick={handleDeleteContent}
                disabled={isLoading}
                variant="destructive"
                className="h-12 flex flex-col items-center justify-center space-y-1"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-xs">Delete Content</span>
              </Button>
            </div>
          </div>

          <Separator />

          {/* Section Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">Section Information</h3>
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status:</span>
                <span className="text-green-600 font-medium">Active</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last Updated:</span>
                <span className="text-foreground">Today</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Content Items:</span>
                <span className="text-foreground">Loading...</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Session Info */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-foreground">Session</h3>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Logged in as: <span className="text-foreground font-medium">alkahaf</span>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="h-8 text-xs"
              >
                <LogOut className="w-3 h-3 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-center space-x-2">
            <img 
              src="/lovable-uploads/afca2484-6aab-4993-b140-670e97a67203.png" 
              alt="Al Kahaf Publications" 
              className="w-4 h-4"
            />
            <p className="text-xs text-muted-foreground">
              Powered by Al Kaḥaf Publications
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};