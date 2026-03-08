import React from 'react';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router';
import {
  WireCard,
  WireButton,
  WireChartPlaceholder,
  WireBadge,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react';

export const ExamDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const mockExam = {
    id: id || '1',
    type: 'TYT' as const,
    date: '2026-03-01',
    subjects: [
      { name: 'Turkish', correct: 32, incorrect: 6, blank: 2, net: 30 },
      { name: 'Mathematics', correct: 28, incorrect: 8, blank: 4, net: 24 },
      { name: 'Science', correct: 18, incorrect: 4, blank: 2, net: 17 },
      { name: 'Social Studies', correct: 22, incorrect: 6, blank: 2, net: 20.5 },
    ],
    totalNet: 91.5,
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/exams')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Exams</span>
        </button>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-2">{mockExam.type} Mock Exam</h1>
            <p className="text-gray-600">{mockExam.date}</p>
          </div>
          <WireBadge>{mockExam.type}</WireBadge>
        </div>

        {/* Total Net Score */}
        <WireCard className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Net Score</p>
              <p className="text-4xl font-bold">{mockExam.totalNet}</p>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <TrendingUp size={32} />
              <span className="text-2xl font-bold">+8.5</span>
            </div>
          </div>
        </WireCard>

        {/* Subject Breakdown */}
        <WireCard title="Subject-Level Breakdown" className="mb-6">
          <div className="space-y-4">
            {mockExam.subjects.map((subject, i) => (
              <div key={i} className="border-2 border-black p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold">{subject.name}</h3>
                  <p className="text-2xl font-bold">{subject.net}</p>
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="border border-green-600 bg-green-50 p-2 text-center">
                    <p className="text-gray-600">Correct</p>
                    <p className="font-bold">{subject.correct}</p>
                  </div>
                  <div className="border border-red-600 bg-red-50 p-2 text-center">
                    <p className="text-gray-600">Incorrect</p>
                    <p className="font-bold">{subject.incorrect}</p>
                  </div>
                  <div className="border border-gray-400 bg-gray-50 p-2 text-center">
                    <p className="text-gray-600">Blank</p>
                    <p className="font-bold">{subject.blank}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </WireCard>

        {/* Weak Topics Auto-Detection */}
        <WireCard title="Weak Topics (Auto-Detected)" className="mb-6">
          <div className="space-y-3">
            <div className="p-3 border-2 border-red-600 bg-red-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">Mathematics - Geometry</p>
                  <p className="text-sm text-gray-600">Low correct rate: 45%</p>
                </div>
                <WireBadge variant="outline">Needs Work</WireBadge>
              </div>
            </div>
            <div className="p-3 border-2 border-yellow-600 bg-yellow-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">Science - Biology</p>
                  <p className="text-sm text-gray-600">Below target: 60%</p>
                </div>
                <WireBadge variant="outline">Practice More</WireBadge>
              </div>
            </div>
          </div>
        </WireCard>

        {/* Progress Chart */}
        <WireCard title="Net Score Progress">
          <WireChartPlaceholder type="line" height="h-48" />
          <p className="text-sm text-gray-600 mt-3 text-center">Last 5 {mockExam.type} exams</p>
        </WireCard>
      </div>
    </div>
  );
};
