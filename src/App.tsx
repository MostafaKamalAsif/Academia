import React, { useState, useEffect } from 'react';
import { Page } from './types';
import { LoginPage, SignUpPage } from './components/Auth';
import { Sidebar, Header } from './components/Layout';
import { 
  Dashboard, 
  Semesters, 
  Subjects, 
  Assignments, 
  Notes, 
  Settings 
} from './components/Pages';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle theme switching
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Render authentication pages
  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return <SignUpPage onNavigate={handleNavigate} onLogin={handleLogin} />;
    }
    return <LoginPage onNavigate={handleNavigate} onLogin={handleLogin} />;
  }

  // Render main application
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'semesters': return <Semesters />;
      case 'subjects': return <Subjects />;
      case 'assignments': return <Assignments />;
      case 'notes': return <Notes />;
      case 'settings': return <Settings isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
        onLogout={handleLogout}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={currentPage} onMenuClick={() => setIsMobileMenuOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-muted/20">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
