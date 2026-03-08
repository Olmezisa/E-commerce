import React from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireEmptyState,
  WireListItem,
} from '../../components/wireframe/WireComponents';
import { Plus, FileText, TrendingUp, TrendingDown } from 'lucide-react';

export const ExamListScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  const mockExams = state.mockExams.length > 0 ? state.mockExams : [
    {
      id: '1',
      type: 'TYT' as const,
      date: '2026-03-01',
      subjects: [
        { name: 'Turkish', correct: 32, incorrect: 6, blank: 2, net: 30 },
        { name: 'Math', correct: 28, incorrect: 8, blank: 4, net: 24 },
      ],
      totalNet: 54,
    },
    {
      id: '2',
      type: 'AYT' as const,
      date: '2026-02-25',
      subjects: [
        { name: 'Math', correct: 25, incorrect: 10, blank: 5, net: 20 },
        { name: 'Physics', correct: 20, incorrect: 8, blank: 6, net: 16 },
      ],
      totalNet: 36,
    },
  ];

  const avgNet = mockExams.length > 0
    ? (mockExams.reduce((acc, exam) => acc + exam.totalNet, 0) / mockExams.length).toFixed(1)
    : '0';

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Mock Exams</h1>
        <WireButton onClick={() => navigate('/exams/add')}>
          <Plus size={20} className="inline mr-2" />
          Enter Exam
        </WireButton>
      </div>

      {/* Summary Stats */}
      <WireCard className="mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Total Exams</p>
            <p className="text-2xl font-bold">{mockExams.length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Avg Net</p>
            <p className="text-2xl font-bold">{avgNet}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Best Net</p>
            <p className="text-2xl font-bold">54</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Progress</p>
            <div className="flex items-center gap-1">
              <TrendingUp size={20} />
              <p className="text-2xl font-bold">+12%</p>
            </div>
          </div>
        </div>
      </WireCard>

      {/* Exam List */}
      <WireCard title="Exam History" className="mb-6">
        {mockExams.length === 0 ? (
          <WireEmptyState
            icon={<FileText size={48} />}
            title="No mock exams yet"
            description="Enter your first mock exam result to track progress"
            action={<WireButton onClick={() => navigate('/exams/add')}>Enter First Exam</WireButton>}
          />
        ) : (
          <div>
            {mockExams.map((exam) => (
              <WireListItem
                key={exam.id}
                title={`${exam.type} Mock Exam`}
                subtitle={`${exam.date} • ${exam.subjects.length} subjects`}
                badge={<WireBadge>{exam.type}</WireBadge>}
                onClick={() => navigate(`/exams/${exam.id}`)}
                rightElement={
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total Net</p>
                    <p className="text-xl font-bold">{exam.totalNet}</p>
                  </div>
                }
              />
            ))}
          </div>
        )}
      </WireCard>
    </div>
  );
};
