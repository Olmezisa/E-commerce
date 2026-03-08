import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { MobileLayout } from '../components/layout/MobileLayout';
import { WebLayout } from '../components/layout/WebLayout';

export const MainLayout: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!state.isAuthenticated) {
      navigate('/');
    }
  }, [state.isAuthenticated, navigate]);

  if (!state.isAuthenticated) {
    return null;
  }

  // Determine layout based on viewMode
  if (state.viewMode === 'mobile') {
    return (
      <MobileLayout>
        <Outlet />
      </MobileLayout>
    );
  }

  return (
    <WebLayout>
      <Outlet />
    </WebLayout>
  );
};
