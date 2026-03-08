import React from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router';

interface MobileHeaderProps {
  title: string;
  showBack?: boolean;
  onBackClick?: () => void;
  showMenu?: boolean;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ title, showBack, onBackClick, showMenu = true }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Roadmap', path: '/roadmap' },
    { label: 'Study Tracking', path: '/study' },
    { label: 'Mock Exams', path: '/exams' },
    { label: 'Calendar', path: '/calendar' },
    { label: 'Study Groups', path: '/groups' },
    { label: 'Mistake Pool', path: '/mistakes' },
    { label: 'Resources', path: '/resources' },
    { label: 'Community', path: '/community' },
    { label: 'Leaderboard', path: '/leaderboard' },
    { label: 'Moderation', path: '/moderation' },
    { label: 'Admin Panel', path: '/admin' },
    { label: 'Settings', path: '/settings' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 border-b-2 border-black p-4 bg-white z-50 flex items-center gap-3">
        {showBack && (
          <button onClick={onBackClick} className="hover:bg-gray-100 p-1">
            <ArrowLeft size={20} />
          </button>
        )}
        <h1 className="font-bold text-lg flex-1">{title}</h1>
        {showMenu && (
          <button onClick={() => setMenuOpen(!menuOpen)} className="hover:bg-gray-100 p-1">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </header>

      {/* Menu Overlay */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40" 
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Menu Drawer */}
      <div 
        className={`fixed top-[57px] right-0 bottom-0 w-64 bg-white border-l-2 border-black z-50 transform transition-transform duration-300 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="p-4 overflow-auto h-full">
          <h2 className="font-bold text-sm text-gray-600 mb-3">NAVIGATION</h2>
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 border-2 border-transparent hover:bg-gray-100 font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
};