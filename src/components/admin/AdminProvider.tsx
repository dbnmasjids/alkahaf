import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { AdminPanel } from './AdminPanel';
import { useAuth } from '@/hooks/useAuth';

type SectionType = 'insights' | 'audio' | 'welfare';

interface AdminContextType {
  triggerAdminAction: (sectionType: SectionType) => void;
  isAdmin: boolean;
  user: any;
  signOut: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider = ({ children }: AdminProviderProps) => {
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [currentSection, setCurrentSection] = useState<SectionType | null>(null);
  const { user, isAdmin, signOut } = useAuth();

  const triggerAdminAction = useCallback((sectionType: SectionType) => {
    setCurrentSection(sectionType);
    
    if (isAdmin) {
      setShowAdminPanel(true);
    } else {
      // Redirect to auth page if not admin
      window.location.href = '/auth';
    }
  }, [isAdmin]);

  const handleSignOut = async () => {
    await signOut();
    setShowAdminPanel(false);
    setCurrentSection(null);
  };

  const value: AdminContextType = {
    triggerAdminAction,
    isAdmin,
    user,
    signOut: handleSignOut
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
      
      <AdminPanel
        isOpen={showAdminPanel}
        onClose={() => setShowAdminPanel(false)}
        sectionType={currentSection}
      />
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};