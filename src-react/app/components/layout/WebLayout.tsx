import React, { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  BarChart3,
  AlertCircle,
  Library,
  Users,
  Trophy,
  Settings,
  LogOut,
  Shield,
  UserCog,
  MapPin,
  Calendar,
  UsersRound,
} from 'lucide-react';

interface WebLayoutProps {
  children: ReactNode;
}

export const WebLayout: React.FC<WebLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, logout } = useApp();

  const isAdmin = state.user?.role === 'admin';
  const isModerator = state.user?.role === 'moderator' || isAdmin;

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

  const moderatorItems = isModerator ? [
    { icon: Shield, label: 'Moderation', path: '/moderation' },
  ] : [];

  const adminItems = isAdmin ? [
    { icon: UserCog, label: 'Admin Panel', path: '/admin' },
  ] : [];

  const bottomItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <aside className="w-64 border-r-2 border-black flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b-2 border-black">
          <h1 className="font-bold text-xl">YKS Coaching</h1>
          {state.user && (
            <div className="mt-2 text-sm">
              <p className="font-medium">{state.user.username}</p>
              <p className="text-gray-600 text-xs uppercase">{state.user.role}</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-auto">
          <div className="p-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2 mb-1 border-2 ${
                    isActive ? 'bg-black text-white border-black' : 'bg-white text-black border-transparent hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom Items */}
        <div className="border-t-2 border-black p-2">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 mb-1 border-2 ${
                  isActive ? 'bg-black text-white border-black' : 'bg-white text-black border-transparent hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 border-2 border-transparent hover:bg-gray-100"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};