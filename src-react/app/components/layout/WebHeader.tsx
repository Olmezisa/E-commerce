import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useApp } from '../../context/AppContext';
import { Home, BookOpen, FileText, Users, User, Shield, Calendar, Target, MessageSquare, Trophy } from 'lucide-react';

export const WebHeader: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, logout } = useApp();

  const mainNavItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Target, label: 'Roadmap', path: '/roadmap' },
    { icon: BookOpen, label: 'Study', path: '/study' },
    { icon: FileText, label: 'Exams', path: '/exams' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: Users, label: 'Groups', path: '/groups' },
    { icon: MessageSquare, label: 'Community', path: '/community' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <header className="border-b-2 border-black bg-white">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-bold text-2xl cursor-pointer" onClick={() => navigate('/dashboard')}>
            YKS Coaching Platform
          </h1>
          <div className="flex items-center gap-4">
            {state.user && (
              <>
                <div className="text-right">
                  <div className="font-bold">{state.user.username}</div>
                  <div className="text-sm text-gray-600">{state.user.points} points</div>
                </div>
                <button
                  onClick={() => navigate('/profile')}
                  className="border-2 border-black px-4 py-2 hover:bg-gray-100"
                >
                  Profile
                </button>
                {(state.user.role === 'admin' || state.user.role === 'moderator') && (
                  <button
                    onClick={() => navigate(state.user.role === 'admin' ? '/admin' : '/moderation')}
                    className="border-2 border-black px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                  >
                    <Shield size={16} />
                    {state.user.role === 'admin' ? 'Admin' : 'Moderation'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
        <nav className="flex gap-2">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-2 px-4 py-2 border-2 border-black ${
                  isActive(item.path) ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'
                }`}
              >
                <Icon size={16} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
