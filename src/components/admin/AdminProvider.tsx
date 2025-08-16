import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { AdminLoginModal } from './AdminLoginModal';
import { AdminPanel } from './AdminPanel';
import { useAdminAuth } from '@/hooks/useAdminAuth';

type SectionType = 'insights' | 'audio' | 'welfare';

interface AdminContextType {
  triggerAdminAction: (sectionType: SectionType) => void;
  isAuthenticated: boolean;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider = ({ children }: AdminProviderProps) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [currentSection, setCurrentSection] = useState<SectionType | null>(null);
  const { isAuthenticated, logout } = useAdminAuth();

  const triggerAdminAction = useCallback((sectionType: SectionType) => {
    setCurrentSection(sectionType);
    
    if (isAuthenticated) {
      setShowAdminPanel(true);
    } else {
      setShowLoginModal(true);
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = () => {
    setShowLoginModal(false);
    setShowAdminPanel(true);
  };

  const handleLogout = () => {
    logout();
    setShowAdminPanel(false);
    setCurrentSection(null);
  };

  const value: AdminContextType = {
    triggerAdminAction,
    isAuthenticated,
    logout: handleLogout
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
      
      <AdminLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      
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