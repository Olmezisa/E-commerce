import React from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireTextarea,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, CheckCircle, Calendar, Bell } from 'lucide-react';
import { toast } from 'sonner';

export const MistakeDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const mockMistake = {
    id: id || '1',
    subject: 'Chemistry',
    topic: 'Mol Concept',
    type: 'knowledge' as const,
    status: 'unreviewed' as const,
    date: '2026-03-02',
    notes: 'Need to review the formula: n = m / M',
  };

  const handleMarkReviewed = () => {
    toast.success('Mistake marked as reviewed!');
    navigate('/mistakes');
  };

  const handleScheduleReminder = () => {
    toast.success('Reminder scheduled for tomorrow');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/mistakes')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Mistake Pool</span>
        </button>
      </div>

      <div className="max-w-3xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Mistake Detail</h1>
          <WireBadge variant={mockMistake.status === 'unreviewed' ? 'default' : 'outline'}>
            {mockMistake.status}
          </WireBadge>
        </div>

        {/* Mistake Info */}
        <WireCard className="mb-6">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Subject</p>
              <p className="font-bold text-lg">{mockMistake.subject}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Topic</p>
              <p className="font-bold text-lg">{mockMistake.topic}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Error Type</p>
              <p className="font-bold capitalize">{mockMistake.type} Gap</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date Added</p>
              <p className="font-bold">{mockMistake.date}</p>
            </div>
          </div>
        </WireCard>

        {/* Image Placeholder */}
        <WireCard title="Question Image" className="mb-6">
          <div className="border-2 border-dashed border-gray-400 p-12 text-center bg-gray-50">
            <p className="text-gray-600">[Question Image Placeholder]</p>
            <p className="text-sm text-gray-500 mt-2">640 x 480</p>
          </div>
        </WireCard>

        {/* Solution Notes */}
        <WireCard title="Solution Notes" className="mb-6">
          <WireTextarea
            value={mockMistake.notes}
            rows={6}
            placeholder="Add your understanding of the correct solution..."
          />
          <WireButton className="mt-3" onClick={() => toast.success('Notes saved!')}>
            Save Notes
          </WireButton>
        </WireCard>

        {/* Actions */}
        <WireCard title="Actions">
          <div className="space-y-3">
            <WireButton fullWidth onClick={handleMarkReviewed}>
              <CheckCircle size={20} className="inline mr-2" />
              Mark as Reviewed
            </WireButton>

            <WireButton fullWidth variant="secondary" onClick={handleScheduleReminder}>
              <Bell size={20} className="inline mr-2" />
              Schedule Reminder
            </WireButton>

            <div className="p-4 border-2 border-gray-300 bg-gray-50">
              <p className="font-medium mb-2 flex items-center gap-2">
                <Calendar size={16} />
                Spaced Repetition Schedule
              </p>
              <div className="text-sm space-y-1">
                <p>• Review again: Tomorrow</p>
                <p>• Follow-up: In 3 days</p>
                <p>• Final review: In 7 days</p>
              </div>
            </div>
          </div>
        </WireCard>

        {/* Weak Topic Suggestion */}
        <div className="mt-6 p-4 border-2 border-yellow-600 bg-yellow-50">
          <p className="font-medium mb-2">💡 Suggestion</p>
          <p className="text-sm">
            This is your 3rd mistake in "Mol Concept". Consider reviewing this topic thoroughly.
          </p>
          <WireButton size="sm" className="mt-3" onClick={() => navigate('/resources')}>
            Link to Resource
          </WireButton>
        </div>
      </div>
    </div>
  );
};
