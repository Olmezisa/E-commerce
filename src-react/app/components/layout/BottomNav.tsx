import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Home, BookOpen, FileText, Users, User, Calendar, Target } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Target, label: 'Roadmap', path: '/roadmap' },
    { icon: BookOpen, label: 'Study', path: '/study' },
    { icon: Users, label: 'Groups', path: '/groups' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t-2 border-black bg-white z-40">
      <div className="flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path || location.pathname.startsWith(tab.path + '/');
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex-1 flex flex-col items-center py-2 px-1 border-r border-black last:border-r-0 ${
                isActive ? 'bg-black text-white' : 'bg-white text-black'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
