import React from 'react';
import { useApp } from '../context/AppContext';
import { WireButton } from './wireframe/WireComponents';
import { Smartphone, Monitor } from 'lucide-react';

export const ViewModeToggle: React.FC = () => {
  const { state, setViewMode } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex gap-2 border-4 border-black bg-white p-2">
      <WireButton
        size="sm"
        variant={state.viewMode === 'mobile' ? 'primary' : 'ghost'}
        onClick={() => setViewMode('mobile')}
      >
        <Smartphone size={20} className="inline mr-2" />
        Mobile
      </WireButton>
      <WireButton
        size="sm"
        variant={state.viewMode === 'web' ? 'primary' : 'ghost'}
        onClick={() => setViewMode('web')}
      >
        <Monitor size={20} className="inline mr-2" />
        Web
      </WireButton>
    </div>
  );
};