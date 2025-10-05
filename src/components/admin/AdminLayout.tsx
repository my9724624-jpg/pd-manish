import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  FileText, 
  Briefcase, 
  MessageSquare,
  Calendar,
  LogOut,
  Menu,
  X,
  Mail,
  Phone,
  Bot,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Services', href: '/admin/services', icon: Bot },
    { name: 'Portfolio', href: '/admin/portfolio', icon: Briefcase },
    { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
    { name: 'Articles', href: '/admin/articles', icon: FileText },
    { name: 'Events', href: '/admin/events', icon: Calendar },
    { name: 'Feedback', href: '/admin/feedback', icon: Mail },
    { name: 'Contacts', href: '/admin/contacts', icon: Phone },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
    { name: 'Profile', href: '/admin/profile', icon: User },
  ];

  const isActive = (href: string) => {
    if (href === '/admin/dashboard') {
      return location.pathname === '/admin/dashboard' || location.pathname === '/';
    }
    return location.pathname === href;
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200 ease-in-out`}>
        <GlassCard className="h-full rounded-none border-l-0 border-t-0 border-b-0">
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-6 border-b border-glass-2">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-gold rounded-lg flex items-center justify-center">
                  <Briefcase className="h-5 w-5 text-dark" />
                </div>
                <span className="text-xl font-bold text-gold">Admin</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-6 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'bg-gradient-gold text-dark'
                      : 'text-white-glass hover:bg-glass-2 hover:text-white'
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* User info */}
            <div className="p-6 border-t border-glass-2">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center mr-3">
                  <span className="text-dark font-semibold">
                    {user?.name?.charAt(0).toUpperCase() || 'A'}
                  </span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{user?.name || 'Admin'}</p>
                  <p className="text-white-glass text-xs">{user?.email || 'admin@example.com'}</p>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={logout}
                className="w-full justify-start"
                icon={LogOut}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        <div className="p-8">
          {children}
        </div>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};