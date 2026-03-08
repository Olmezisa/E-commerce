import React, { ReactNode, useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Home, BookOpen, FileText, Users, User, MapPin, Calendar, UsersRound, Shield, UserCog, Menu, X, LayoutDashboard, BarChart3, AlertCircle, Library, Trophy, Settings, LogOut, ChevronDown } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface MobileLayoutProps {
  children: ReactNode;
}

export const MobileLayout: React.FC<MobileLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: MapPin, label: 'Roadmap', path: '/roadmap' },
    { icon: BookOpen, label: 'Study Tracking', path: '/study' },
    { icon: FileText, label: 'Mock Exams', path: '/exams' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: UsersRound, label: 'Study Groups', path: '/groups' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: AlertCircle, label: 'Mistake Pool', path: '/mistakes' },
    { icon: Library, label: 'Resources', path: '/resources' },
    { icon: Users, label: 'Community', path: '/community' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
    { icon: Shield, label: 'Moderation', path: '/moderation' },
    { icon: UserCog, label: 'Admin Panel', path: '/admin' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
    setProfileMenuOpen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <header className="border-b-2 border-black p-4 flex items-center justify-between bg-white relative z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1 hover:bg-gray-100"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <h1 className="font-bold text-xl absolute left-1/2 transform -translate-x-1/2">
          YKS Coaching
        </h1>

        <button
          onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          className="p-1 hover:bg-gray-100 relative"
        >
          <User size={24} />
        </button>

        {/* Profile Dropdown Menu */}
        {profileMenuOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setProfileMenuOpen(false)}
            />
            <div className="absolute top-full right-4 mt-2 w-48 bg-white border-2 border-black shadow-lg z-50">
              <button
                onClick={() => handleNavigation('/profile')}
                className="w-full text-left px-4 py-3 border-b-2 border-black hover:bg-gray-100 flex items-center gap-2"
              >
                <User size={18} />
                <span className="font-medium">Profile</span>
              </button>
              <button
                onClick={() => handleNavigation('/settings')}
                className="w-full text-left px-4 py-3 hover:bg-gray-100 flex items-center gap-2"
              >
                <Settings size={18} />
                <span className="font-medium">Settings</span>
              </button>
            </div>
          </>
        )}
      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <div 
        className={`fixed top-[57px] left-0 bottom-0 w-64 bg-white border-r-2 border-black z-50 transform transition-transform duration-300 flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* User Info */}
        {state.user && (
          <div className="p-4 border-b-2 border-black">
            <p className="font-bold">{state.user.username}</p>
            <p className="text-xs text-gray-600 uppercase mt-1">{state.user.role}</p>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 overflow-auto p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 mb-1 border-2 ${
                  isActive ? 'bg-black text-white border-black' : 'bg-white text-black border-transparent hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Items */}
        <div className="border-t-2 border-black p-2">
          <button
            onClick={() => handleNavigation('/settings')}
            className={`w-full flex items-center gap-3 px-3 py-2 mb-1 border-2 ${
              location.pathname === '/settings' ? 'bg-black text-white border-black' : 'bg-white text-black border-transparent hover:bg-gray-100'
            }`}
          >
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 border-2 border-transparent hover:bg-gray-100"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};