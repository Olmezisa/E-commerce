import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireButton,
  WireInput,
  WireTextarea,
  WireSelect,
  WireCard,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, Send, Coins } from 'lucide-react';
import { toast } from 'sonner';

export const CreatePostScreen: React.FC = () => {
  const navigate = useNavigate();
  const { addPost, state } = useApp();

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subject: 'Mathematics',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const POSTING_COST = 10;
  const userPoints = state.user?.points || 0;
  const canAfford = userPoints >= POSTING_COST;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title) newErrors.title = 'Title is required';
    if (formData.title.length < 10) newErrors.title = 'Title must be at least 10 characters';
    if (!formData.content) newErrors.content = 'Content is required';
    if (formData.content.length < 20) newErrors.content = 'Content must be at least 20 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (!canAfford) {
      toast.error('Insufficient points to create a post');
      return;
    }

    addPost({
      title: formData.title,
      content: formData.content,
      subject: formData.subject,
    });

    toast.success(`Post created! ${POSTING_COST} points deducted`);
    navigate('/community');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/community')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Community</span>
        </button>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Create New Post</h1>
        <p className="text-gray-600 mb-6">Ask a question or start a discussion</p>

        {/* Point Cost Indicator */}
        <WireCard className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins size={20} />
              <span className="font-medium">Posting Cost:</span>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg">{POSTING_COST} points</p>
              <p className="text-sm text-gray-600">Your balance: {userPoints} points</p>
            </div>
          </div>
          {!canAfford && (
            <div className="mt-3 p-3 border-2 border-red-600 bg-red-50">
              <p className="font-medium text-sm">Insufficient points! Earn points by studying and completing exams.</p>
            </div>
          )}
        </WireCard>

        <div className="space-y-4">
          <WireInput
            label="Title"
            placeholder="What's your question?"
            value={formData.title}
            onChange={(value) => setFormData({ ...formData, title: value })}
            error={errors.title}
            required
          />

          <WireSelect
            label="Subject Tag"
            value={formData.subject}
            onChange={(value) => setFormData({ ...formData, subject: value })}
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Chemistry', label: 'Chemistry' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Biology', label: 'Biology' },
              { value: 'Turkish', label: 'Turkish' },
              { value: 'General', label: 'General' },
            ]}
          />

          <WireTextarea
            label="Content"
            placeholder="Describe your question in detail..."
            value={formData.content}
            onChange={(value) => setFormData({ ...formData, content: value })}
            rows={8}
          />
          {errors.content && <p className="text-sm text-red-600">{errors.content}</p>}

          <div className="flex gap-3 pt-4">
            <WireButton onClick={handleSubmit} disabled={!canAfford}>
              <Send size={20} className="inline mr-2" />
              Post Question ({POSTING_COST} pts)
            </WireButton>
            <WireButton variant="ghost" onClick={() => navigate('/community')}>
              Cancel
            </WireButton>
          </div>
        </div>

        {/* Business Rule Note */}
        <div className="mt-8 p-4 border-2 border-gray-300 bg-gray-50">
          <p className="text-sm font-medium mb-2">💡 Business Rule:</p>
          <p className="text-xs text-gray-600">
            Creating posts costs points to encourage quality discussions. Earn points through study sessions, mock exams, and helping others.
          </p>
        </div>
      </div>
    </div>
  );
};
