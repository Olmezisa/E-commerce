import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { BookOpen } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-white">
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 border-4 border-black rounded-full flex items-center justify-center mb-6">
          <BookOpen size={48} className="text-black" />
        </div>
        <h1 className="text-3xl font-bold mb-2">YKS Coaching</h1>
        <p className="text-gray-600">Data-Driven Exam Preparation</p>
      </div>
    </div>
  );
};
