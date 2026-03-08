import React from 'react';
import { useNavigate } from 'react-router';
import { WireButton } from '../../components/wireframe/WireComponents';
import { BookOpen } from 'lucide-react';

export const WelcomeScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-32 h-32 border-4 border-black rounded-full flex items-center justify-center mb-8">
          <BookOpen size={64} className="text-black" />
        </div>
        
        <h1 className="text-3xl font-bold mb-4 text-center">Welcome to YKS Coaching</h1>
        <p className="text-gray-600 text-center mb-8 max-w-md">
          Track your study sessions, analyze mock exams, manage mistakes, and prepare for success with data-driven insights.
        </p>

        <div className="w-full max-w-sm space-y-3">
          <WireButton fullWidth onClick={() => navigate('/register')}>
            Create Account
          </WireButton>
          <WireButton fullWidth variant="secondary" onClick={() => navigate('/login')}>
            Login
          </WireButton>
        </div>
      </div>

      <div className="border-t-2 border-black p-4 text-center text-sm text-gray-600">
        <p>© 2026 YKS Coaching Platform</p>
      </div>
    </div>
  );
};
