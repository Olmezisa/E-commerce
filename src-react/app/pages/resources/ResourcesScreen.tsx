import React from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireEmptyState,
  WireListItem,
  WireBadge,
} from '../../components/wireframe/WireComponents';
import { Plus, BookOpen, CheckCircle, Play, Pause } from 'lucide-react';

export const ResourcesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  const mockResources = state.resources.length > 0 ? state.resources : [
    {
      id: '1',
      name: 'Palme Matematik Soru Bankası',
      subject: 'Mathematics',
      targetAmount: 500,
      currentProgress: 320,
      startDate: '2026-02-01',
      status: 'active' as const,
    },
    {
      id: '2',
      name: 'Kimya Konu Anlatım Kitabı',
      subject: 'Chemistry',
      targetAmount: 300,
      currentProgress: 300,
      startDate: '2026-01-15',
      status: 'completed' as const,
    },
    {
      id: '3',
      name: 'Fizik Problem Çözme',
      subject: 'Physics',
      targetAmount: 400,
      currentProgress: 150,
      startDate: '2026-02-15',
      status: 'active' as const,
    },
  ];

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Resources</h1>
        <WireButton onClick={() => navigate('/resources/add')}>
          <Plus size={20} className="inline mr-2" />
          Add Resource
        </WireButton>
      </div>

      {/* Summary Stats */}
      <WireCard className="mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Total Resources</p>
            <p className="text-2xl font-bold">{mockResources.length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Active</p>
            <p className="text-2xl font-bold">{mockResources.filter(r => r.status === 'active').length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Completed</p>
            <p className="text-2xl font-bold">{mockResources.filter(r => r.status === 'completed').length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Avg Progress</p>
            <p className="text-2xl font-bold">65%</p>
          </div>
        </div>
      </WireCard>

      {/* Resource List */}
      <WireCard title="Your Resources">
        {mockResources.length === 0 ? (
          <WireEmptyState
            icon={<BookOpen size={48} />}
            title="No resources tracked yet"
            description="Add your study books and materials to track progress"
            action={<WireButton onClick={() => navigate('/resources/add')}>Add First Resource</WireButton>}
          />
        ) : (
          <div className="space-y-4">
            {mockResources.map((resource) => {
              const progressPercent = Math.round((resource.currentProgress / resource.targetAmount) * 100);
              
              return (
                <div
                  key={resource.id}
                  className="border-2 border-black p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => navigate(`/resources/${resource.id}`)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-bold">{resource.name}</h3>
                        <WireBadge variant="outline">{resource.subject}</WireBadge>
                        {resource.status === 'completed' && (
                          <WireBadge>
                            <CheckCircle size={14} className="inline mr-1" />
                            Completed
                          </WireBadge>
                        )}
                        {resource.status === 'active' && (
                          <WireBadge variant="outline">
                            <Play size={14} className="inline mr-1" />
                            Active
                          </WireBadge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        Started: {resource.startDate} • {resource.currentProgress} / {resource.targetAmount} pages
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-2xl font-bold">{progressPercent}%</p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-4 border-2 border-black bg-gray-100">
                    <div
                      className="h-full bg-black transition-all"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </WireCard>
    </div>
  );
};
