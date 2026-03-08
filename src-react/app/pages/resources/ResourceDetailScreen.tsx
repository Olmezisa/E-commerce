import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireEmptyState,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, CheckCircle, Play, Plus, BookOpen, Edit, Trash2 } from 'lucide-react';

export const ResourceDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();

  // Find resource or use mock data
  const mockResources = [
    {
      id: '1',
      name: 'Palme Matematik Soru Bankası',
      subject: 'Mathematics',
      targetAmount: 500,
      currentProgress: 320,
      startDate: '2026-02-01',
      status: 'active' as const,
      description: 'Comprehensive mathematics question bank for YKS preparation',
      sessions: [
        { id: '1', date: '2026-03-01', pagesCompleted: 20 },
        { id: '2', date: '2026-03-02', pagesCompleted: 15 },
        { id: '3', date: '2026-03-03', pagesCompleted: 25 },
      ],
    },
    {
      id: '2',
      name: 'Kimya Konu Anlatım Kitabı',
      subject: 'Chemistry',
      targetAmount: 300,
      currentProgress: 300,
      startDate: '2026-01-15',
      status: 'completed' as const,
      description: 'Chemistry theory textbook',
      sessions: [
        { id: '1', date: '2026-02-20', pagesCompleted: 30 },
        { id: '2', date: '2026-02-25', pagesCompleted: 25 },
      ],
    },
    {
      id: '3',
      name: 'Fizik Problem Çözme',
      subject: 'Physics',
      targetAmount: 400,
      currentProgress: 150,
      startDate: '2026-02-15',
      status: 'active' as const,
      description: 'Physics problem solving book',
      sessions: [
        { id: '1', date: '2026-03-01', pagesCompleted: 10 },
      ],
    },
  ];

  const resource = mockResources.find((r) => r.id === id);

  if (!resource) {
    return (
      <div className="p-4 md:p-6 max-w-6xl mx-auto">
        <WireCard>
          <WireEmptyState
            icon={<BookOpen size={48} />}
            title="Resource not found"
            description="The resource you're looking for doesn't exist."
            action={<WireButton onClick={() => navigate('/resources')}>Back to Resources</WireButton>}
          />
        </WireCard>
      </div>
    );
  }

  const progressPercent = Math.round((resource.currentProgress / resource.targetAmount) * 100);

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <WireButton variant="secondary" className="mb-4" onClick={() => navigate('/resources')}>
          <ArrowLeft size={20} className="inline mr-2" />
          Back to Resources
        </WireButton>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold">{resource.name}</h1>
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
            <p className="text-gray-600">{resource.description}</p>
          </div>
          <div className="flex gap-2 ml-4">
            <WireButton variant="secondary" size="sm">
              <Edit size={16} className="inline mr-1" />
              Edit
            </WireButton>
            <WireButton variant="danger" size="sm">
              <Trash2 size={16} className="inline mr-1" />
              Delete
            </WireButton>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <WireCard title="Progress Overview" className="mb-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Progress</p>
              <p className="text-3xl font-bold">{progressPercent}%</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Pages Completed</p>
              <p className="text-3xl font-bold">
                {resource.currentProgress} / {resource.targetAmount}
              </p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full h-6 border-2 border-black bg-gray-100">
            <div
              className="h-full bg-black transition-all"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            <div className="border-2 border-black p-3">
              <p className="text-sm text-gray-600 mb-1">Start Date</p>
              <p className="font-bold">{resource.startDate}</p>
            </div>
            <div className="border-2 border-black p-3">
              <p className="text-sm text-gray-600 mb-1">Pages Remaining</p>
              <p className="font-bold">{resource.targetAmount - resource.currentProgress}</p>
            </div>
            <div className="border-2 border-black p-3">
              <p className="text-sm text-gray-600 mb-1">Study Sessions</p>
              <p className="font-bold">{resource.sessions.length}</p>
            </div>
          </div>
        </div>
      </WireCard>

      {/* Study Sessions */}
      <WireCard
        title="Study Sessions"
        action={
          <WireButton size="sm">
            <Plus size={16} className="inline mr-1" />
            Add Session
          </WireButton>
        }
        className="mb-6"
      >
        {resource.sessions.length === 0 ? (
          <WireEmptyState
            icon={<BookOpen size={48} />}
            title="No study sessions yet"
            description="Add your first study session to track progress"
            action={
              <WireButton>
                <Plus size={20} className="inline mr-2" />
                Add First Session
              </WireButton>
            }
          />
        ) : (
          <div className="space-y-3">
            {resource.sessions.map((session) => (
              <div
                key={session.id}
                className="border-2 border-black p-4 flex items-center justify-between"
              >
                <div>
                  <p className="font-bold mb-1">{session.date}</p>
                  <p className="text-sm text-gray-600">
                    {session.pagesCompleted} pages completed
                  </p>
                </div>
                <WireBadge variant="outline">Session #{session.id}</WireBadge>
              </div>
            ))}
          </div>
        )}
      </WireCard>

      {/* Related Resources */}
      <WireCard title="Related Resources">
        <div className="space-y-3">
          {mockResources
            .filter((r) => r.subject === resource.subject && r.id !== resource.id)
            .map((related) => {
              const relatedProgress = Math.round((related.currentProgress / related.targetAmount) * 100);
              return (
                <div
                  key={related.id}
                  className="border-2 border-black p-3 cursor-pointer hover:bg-gray-50"
                  onClick={() => navigate(`/resources/${related.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-bold mb-1">{related.name}</p>
                      <p className="text-sm text-gray-600">
                        {related.currentProgress} / {related.targetAmount} pages
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-xl font-bold">{relatedProgress}%</p>
                    </div>
                  </div>
                </div>
              );
            })}
          {mockResources.filter((r) => r.subject === resource.subject && r.id !== resource.id)
            .length === 0 && (
            <p className="text-center text-gray-600 py-4">
              No other resources in {resource.subject}
            </p>
          )}
        </div>
      </WireCard>
    </div>
  );
};
