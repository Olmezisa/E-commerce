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
  WireChartPlaceholder,
} from '../../components/wireframe/WireComponents';
import { Plus, BookOpen, Clock, TrendingUp } from 'lucide-react';

export const StudyListScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterDate, setFilterDate] = useState('all');

  const mockSessions = state.studySessions.length > 0 ? state.studySessions : [
    { id: '1', subject: 'Mathematics', topic: 'Derivatives', duration: 90, date: '2026-03-03', notes: 'Covered chain rule' },
    { id: '2', subject: 'Chemistry', topic: 'Mol Concept', duration: 60, date: '2026-03-02' },
    { id: '3', subject: 'Physics', topic: 'Newton Laws', duration: 75, date: '2026-03-01' },
  ];

  const totalTime = mockSessions.reduce((acc, s) => acc + s.duration, 0);
  const totalHours = Math.floor(totalTime / 60);
  const totalMinutes = totalTime % 60;

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Study Tracking</h1>
        <WireButton onClick={() => navigate('/study/add')}>
          <Plus size={20} className="inline mr-2" />
          Add Session
        </WireButton>
      </div>

      {/* Summary Stats */}
      <WireCard className="mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Total Time</p>
            <p className="text-2xl font-bold">{totalHours}h {totalMinutes}m</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Sessions</p>
            <p className="text-2xl font-bold">{mockSessions.length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Avg/Session</p>
            <p className="text-2xl font-bold">{mockSessions.length > 0 ? Math.round(totalTime / mockSessions.length) : 0}m</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">This Week</p>
            <p className="text-2xl font-bold">12.5h</p>
          </div>
        </div>
      </WireCard>

      {/* Filters */}
      <WireCard className="mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <WireSelect
            label="Filter by Subject"
            value={filterSubject}
            onChange={setFilterSubject}
            options={[
              { value: 'all', label: 'All Subjects' },
              { value: 'mathematics', label: 'Mathematics' },
              { value: 'chemistry', label: 'Chemistry' },
              { value: 'physics', label: 'Physics' },
              { value: 'biology', label: 'Biology' },
            ]}
          />
          <WireSelect
            label="Filter by Date"
            value={filterDate}
            onChange={setFilterDate}
            options={[
              { value: 'all', label: 'All Time' },
              { value: 'today', label: 'Today' },
              { value: 'week', label: 'This Week' },
              { value: 'month', label: 'This Month' },
            ]}
          />
        </div>
      </WireCard>

      {/* Study Sessions List */}
      <WireCard title="Study Sessions" className="mb-6">
        {mockSessions.length === 0 ? (
          <WireEmptyState
            icon={<BookOpen size={48} />}
            title="No study sessions yet"
            description="Start tracking your study time to monitor progress"
            action={<WireButton onClick={() => navigate('/study/add')}>Add First Session</WireButton>}
          />
        ) : (
          <div>
            {mockSessions.map((session) => (
              <WireListItem
                key={session.id}
                title={`${session.subject} - ${session.topic}`}
                subtitle={`${session.duration} min • ${session.date}`}
                badge={<WireBadge variant="outline">{session.subject}</WireBadge>}
                onClick={() => navigate(`/study/${session.id}`)}
                rightElement={
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock size={16} />
                    <span className="text-sm font-medium">{session.duration}m</span>
                  </div>
                }
              />
            ))}
          </div>
        )}
      </WireCard>

      {/* Analytics Link */}
      <WireButton fullWidth variant="secondary" onClick={() => navigate('/study/analytics')}>
        <TrendingUp size={20} className="inline mr-2" />
        View Detailed Analytics
      </WireButton>
    </div>
  );
};
