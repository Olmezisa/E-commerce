import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireChartPlaceholder,
  WireModal,
  WireInput,
  WireTextarea,
  WireSelect,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, Clock, Calendar, Edit, Trash2, CheckCircle } from 'lucide-react';
import { WebHeader } from '../../components/layout/WebHeader';

export const StudyDetailScreen: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const { id } = useParams();
  const isMobile = state.viewMode === 'mobile';
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Mock study session data
  const session = {
    id: id,
    subject: 'Mathematics',
    topic: 'Logarithms',
    date: '2026-03-03',
    startTime: '14:00',
    endTime: '15:30',
    duration: 90,
    notes: 'Focused on advanced logarithm problems. Need to review change of base formula more.',
    completed: true,
    difficulty: 'medium',
    productivity: 85,
    questionsAnswered: 15,
    correctAnswers: 12,
  };

  return (
    <div className={`min-h-screen bg-white ${isMobile ? '' : 'flex flex-col'}`}>
      {!isMobile && <WebHeader />}

      <div className={`${isMobile ? 'p-4' : 'flex-1 max-w-7xl mx-auto w-full p-8'}`}>
        {/* Back Button */}
        <div className="mb-6">
          <WireButton variant="ghost" onClick={() => navigate('/study')}>
            <ArrowLeft size={20} className="inline mr-2" />
            Back to Study Sessions
          </WireButton>
        </div>

        {/* Title & Actions */}
        <div className="mb-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">
                {session.subject} - {session.topic}
              </h1>
              <div className="flex gap-2 flex-wrap">
                <WireBadge variant="outline">{session.subject}</WireBadge>
                <WireBadge variant={session.completed ? 'default' : 'outline'}>
                  {session.completed ? 'Completed' : 'In Progress'}
                </WireBadge>
                <WireBadge variant="outline">{session.difficulty}</WireBadge>
              </div>
            </div>
            {!isMobile && (
              <div className="flex gap-2">
                <WireButton variant="secondary" onClick={() => setShowEditModal(true)}>
                  <Edit size={20} className="inline mr-2" />
                  Edit
                </WireButton>
                <WireButton variant="danger" onClick={() => setShowDeleteModal(true)}>
                  <Trash2 size={20} className="inline mr-2" />
                  Delete
                </WireButton>
              </div>
            )}
          </div>

          {isMobile && (
            <div className="flex gap-2 mb-4">
              <WireButton fullWidth variant="secondary" onClick={() => setShowEditModal(true)}>
                <Edit size={20} className="inline mr-2" />
                Edit
              </WireButton>
              <WireButton fullWidth variant="danger" onClick={() => setShowDeleteModal(true)}>
                <Trash2 size={20} className="inline mr-2" />
                Delete
              </WireButton>
            </div>
          )}
        </div>

        {/* Session Details */}
        <div className={isMobile ? 'space-y-6' : 'grid grid-cols-2 gap-6 mb-6'}>
          <WireCard title="Session Info">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-gray-600" />
                  <span className="font-bold">Date</span>
                </div>
                <span>{session.date}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-gray-600" />
                  <span className="font-bold">Duration</span>
                </div>
                <span>{session.duration} minutes</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div className="flex items-center gap-2">
                  <Clock size={20} className="text-gray-600" />
                  <span className="font-bold">Time</span>
                </div>
                <span>{session.startTime} - {session.endTime}</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-gray-600" />
                  <span className="font-bold">Status</span>
                </div>
                <WireBadge variant={session.completed ? 'default' : 'outline'}>
                  {session.completed ? 'Completed' : 'In Progress'}
                </WireBadge>
              </div>
            </div>
          </WireCard>

          <WireCard title="Performance">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <span className="font-bold">Productivity</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-3 border-2 border-black bg-gray-200">
                    <div
                      className="h-full bg-black"
                      style={{ width: `${session.productivity}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold">{session.productivity}%</span>
                </div>
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <span className="font-bold">Questions Answered</span>
                <span className="text-lg font-bold">{session.questionsAnswered}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <span className="font-bold">Correct Answers</span>
                <span className="text-lg font-bold">{session.correctAnswers}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">Success Rate</span>
                <WireBadge>
                  {Math.round((session.correctAnswers / session.questionsAnswered) * 100)}%
                </WireBadge>
              </div>
            </div>
          </WireCard>
        </div>

        {/* Notes */}
        <WireCard title="Session Notes" className="mb-6">
          <div className="bg-gray-50 border-2 border-gray-300 p-4">
            <p className="text-gray-700 whitespace-pre-wrap">
              {session.notes || 'No notes added for this session.'}
            </p>
          </div>
        </WireCard>

        {/* Focus Time Chart */}
        <WireCard title="Focus Time Distribution">
          <WireChartPlaceholder type="bar" height="h-64" />
          <p className="text-sm text-gray-600 mt-3">
            Time spent on different subtopics during this session
          </p>
        </WireCard>
      </div>

      {/* Edit Modal */}
      <WireModal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Study Session">
        <div className="space-y-4">
          <WireSelect
            label="Subject"
            value={session.subject}
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Chemistry', label: 'Chemistry' },
              { value: 'Biology', label: 'Biology' },
            ]}
          />
          <WireInput label="Topic" value={session.topic} required />
          <WireInput label="Date" type="date" value={session.date} required />
          <div className="grid grid-cols-2 gap-4">
            <WireInput label="Start Time" type="time" value={session.startTime} required />
            <WireInput label="End Time" type="time" value={session.endTime} required />
          </div>
          <WireSelect
            label="Difficulty"
            value={session.difficulty}
            options={[
              { value: 'easy', label: 'Easy' },
              { value: 'medium', label: 'Medium' },
              { value: 'hard', label: 'Hard' },
            ]}
          />
          <WireTextarea label="Notes" value={session.notes} rows={4} />
          <div className="flex gap-2">
            <WireButton fullWidth onClick={() => setShowEditModal(false)}>
              Save Changes
            </WireButton>
            <WireButton variant="ghost" fullWidth onClick={() => setShowEditModal(false)}>
              Cancel
            </WireButton>
          </div>
        </div>
      </WireModal>

      {/* Delete Confirmation Modal */}
      <WireModal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Study Session">
        <div className="space-y-4">
          <p className="text-gray-700">
            Are you sure you want to delete this study session? This action cannot be undone.
          </p>
          <div className="flex gap-2">
            <WireButton
              fullWidth
              variant="danger"
              onClick={() => {
                setShowDeleteModal(false);
                navigate('/study');
              }}
            >
              Delete Session
            </WireButton>
            <WireButton variant="ghost" fullWidth onClick={() => setShowDeleteModal(false)}>
              Cancel
            </WireButton>
          </div>
        </div>
      </WireModal>
    </div>
  );
};
