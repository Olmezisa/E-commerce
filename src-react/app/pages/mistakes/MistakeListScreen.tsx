import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireEmptyState,
  WireListItem,
  WireSelect,
} from '../../components/wireframe/WireComponents';
import { Plus, AlertCircle } from 'lucide-react';

export const MistakeListScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSubject, setFilterSubject] = useState('all');

  const mockMistakes = state.mistakes.length > 0 ? state.mistakes : [
    {
      id: '1',
      subject: 'Chemistry',
      topic: 'Mol Concept',
      type: 'knowledge' as const,
      status: 'unreviewed' as const,
      date: '2026-03-02',
    },
    {
      id: '2',
      subject: 'Mathematics',
      topic: 'Derivatives',
      type: 'attention' as const,
      status: 'reviewed' as const,
      date: '2026-03-01',
    },
    {
      id: '3',
      subject: 'Physics',
      topic: 'Newton Laws',
      type: 'time' as const,
      status: 'unreviewed' as const,
      date: '2026-02-28',
    },
  ];

  const unreviewedCount = mockMistakes.filter(m => m.status === 'unreviewed').length;

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mistake Pool</h1>
        <WireButton onClick={() => navigate('/mistakes/add')}>
          <Plus size={20} className="inline mr-2" />
          Add Mistake
        </WireButton>
      </div>

      {/* Summary Stats */}
      <WireCard className="mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Total Mistakes</p>
            <p className="text-2xl font-bold">{mockMistakes.length}</p>
          </div>
          <div className="border-2 border-red-600 p-3 bg-red-50">
            <p className="text-sm text-gray-600 mb-1">Unreviewed</p>
            <p className="text-2xl font-bold">{unreviewedCount}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Knowledge Gap</p>
            <p className="text-2xl font-bold">5</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">This Week</p>
            <p className="text-2xl font-bold">8</p>
          </div>
        </div>
      </WireCard>

      {/* Filters */}
      <WireCard className="mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <WireSelect
            label="Filter by Status"
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { value: 'all', label: 'All Mistakes' },
              { value: 'unreviewed', label: 'Unreviewed' },
              { value: 'reviewed', label: 'Reviewed' },
            ]}
          />
          <WireSelect
            label="Filter by Subject"
            value={filterSubject}
            onChange={setFilterSubject}
            options={[
              { value: 'all', label: 'All Subjects' },
              { value: 'mathematics', label: 'Mathematics' },
              { value: 'chemistry', label: 'Chemistry' },
              { value: 'physics', label: 'Physics' },
            ]}
          />
        </div>
      </WireCard>

      {/* Mistake List */}
      <WireCard title="Mistakes" className="mb-6">
        {mockMistakes.length === 0 ? (
          <WireEmptyState
            icon={<AlertCircle size={48} />}
            title="No mistakes tracked yet"
            description="Start building your mistake pool to identify weak areas"
            action={<WireButton onClick={() => navigate('/mistakes/add')}>Add First Mistake</WireButton>}
          />
        ) : (
          <div>
            {mockMistakes.map((mistake) => (
              <WireListItem
                key={mistake.id}
                title={`${mistake.subject} - ${mistake.topic}`}
                subtitle={`${mistake.date} • ${mistake.type} error`}
                badge={
                  <WireBadge variant={mistake.status === 'unreviewed' ? 'default' : 'outline'}>
                    {mistake.status}
                  </WireBadge>
                }
                onClick={() => navigate(`/mistakes/${mistake.id}`)}
              />
            ))}
          </div>
        )}
      </WireCard>

      {/* Reminder Settings Link */}
      <WireButton fullWidth variant="secondary" onClick={() => navigate('/mistakes/reminders')}>
        Configure Spaced Repetition Reminders
      </WireButton>
    </div>
  );
};
