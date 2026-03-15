import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CalendarRange, 
  BookMarked, 
  ClipboardList, 
  FileText, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Moon,
  Sun,
  LogOut,
  Search,
  Bell,
  User,
  Menu,
  X
} from 'lucide-react';
import { Button } from './UI';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export const Sidebar = ({ 
  currentPage, 
  onNavigate, 
  isDarkMode, 
  toggleDarkMode, 
  onLogout,
  isMobileMenuOpen,
  setIsMobileMenuOpen
}: Omit<LayoutProps, 'children'>) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'semesters', label: 'Semesters', icon: CalendarRange },
    { id: 'subjects', label: 'Subjects', icon: BookMarked },
    { id: 'assignments', label: 'Assignments', icon: ClipboardList },
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const sidebarContent = (
    <>
      <div className="p-6 flex items-center justify-between">
        {(!isCollapsed || isMobileMenuOpen) && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">A</span>
            </div>
            <span className="font-bold text-xl tracking-tight">Academia</span>
          </div>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => isMobileMenuOpen ? setIsMobileMenuOpen(false) : setIsCollapsed(!isCollapsed)}
          className={`${isMobileMenuOpen ? 'flex' : 'hidden md:flex'} ml-auto`}
        >
          {isMobileMenuOpen ? <X size={18} /> : isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id as Page);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all ${
                isActive 
                  ? 'bg-primary text-primary-foreground shadow-md' 
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              <Icon size={20} />
              {(!isCollapsed || isMobileMenuOpen) && <span className="font-medium">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          {(!isCollapsed || isMobileMenuOpen) && <span className="font-medium">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        
        <div className={`flex items-center space-x-3 px-3 py-2 rounded-lg ${(isCollapsed && !isMobileMenuOpen) ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center overflow-hidden">
            <img src="https://picsum.photos/seed/me/100/100" alt="Avatar" referrerPolicy="no-referrer" />
          </div>
          {(!isCollapsed || isMobileMenuOpen) && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Mostafa Kamal</p>
              <p className="text-xs text-muted-foreground truncate">Student</p>
            </div>
          )}
          {(!isCollapsed || isMobileMenuOpen) && (
            <button onClick={onLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className={`hidden md:flex h-screen border-r border-border bg-card transition-all duration-300 flex-col ${isCollapsed ? 'w-20' : 'w-64'}`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 md:hidden flex flex-col ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export const Header = ({ title, onMenuClick }: { title: string; onMenuClick: () => void }) => {
  return (
    <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
          <Menu size={20} />
        </Button>
        <h2 className="text-lg md:text-xl font-semibold tracking-tight capitalize">{title}</h2>
      </div>
      
      <div className="flex items-center space-x-2 md:space-x-4">
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="h-9 w-48 xl:w-64 rounded-full bg-muted/50 border-none pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary transition-all"
          />
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-background"></span>
        </Button>
        <Button variant="ghost" size="icon">
          <User size={20} />
        </Button>
      </div>
    </header>
  );
};
