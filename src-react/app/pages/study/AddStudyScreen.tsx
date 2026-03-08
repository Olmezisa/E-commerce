import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireButton,
  WireInput,
  WireSelect,
  WireTextarea,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'sonner';

export const AddStudyScreen: React.FC = () => {
  const navigate = useNavigate();
  const { addStudySession } = useApp();

  const [formData, setFormData] = useState({
    subject: 'Mathematics',
    topic: '',
    duration: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.topic) newErrors.topic = 'Topic is required';
    if (!formData.duration) newErrors.duration = 'Duration is required';
    if (Number(formData.duration) <= 0) newErrors.duration = 'Duration must be greater than 0';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    addStudySession({
      subject: formData.subject,
      topic: formData.topic,
      duration: Number(formData.duration),
      date: formData.date,
      notes: formData.notes || undefined,
    });

    toast.success('Study session added successfully!');
    navigate('/study');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/study')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Study Tracking</span>
        </button>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Add Study Session</h1>
        <p className="text-gray-600 mb-6">Track your study time and topics</p>

        <div className="space-y-4">
          <WireSelect
            label="Subject"
            value={formData.subject}
            onChange={(value) => setFormData({ ...formData, subject: value })}
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Chemistry', label: 'Chemistry' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Biology', label: 'Biology' },
              { value: 'Turkish', label: 'Turkish' },
              { value: 'History', label: 'History' },
              { value: 'Geography', label: 'Geography' },
            ]}
          />

          <WireInput
            label="Topic"
            placeholder="e.g., Derivatives, Mol Concept, Newton's Laws"
            value={formData.topic}
            onChange={(value) => setFormData({ ...formData, topic: value })}
            error={errors.topic}
            required
          />

          <WireInput
            label="Duration (minutes)"
            type="number"
            placeholder="60"
            value={formData.duration}
            onChange={(value) => setFormData({ ...formData, duration: value })}
            error={errors.duration}
            required
          />

          <WireInput
            label="Date"
            type="date"
            value={formData.date}
            onChange={(value) => setFormData({ ...formData, date: value })}
            required
          />

          <WireTextarea
            label="Notes (optional)"
            placeholder="Add any notes about this session..."
            value={formData.notes}
            onChange={(value) => setFormData({ ...formData, notes: value })}
            rows={4}
          />

          <div className="flex gap-3 pt-4">
            <WireButton onClick={handleSave}>
              <Save size={20} className="inline mr-2" />
              Save Session
            </WireButton>
            <WireButton variant="ghost" onClick={() => navigate('/study')}>
              Cancel
            </WireButton>
          </div>
        </div>

        {/* User Flow Indicator */}
        <div className="mt-8 p-4 border-2 border-gray-300 bg-gray-50">
          <p className="text-sm font-medium mb-2">User Flow:</p>
          <p className="text-xs text-gray-600">Dashboard → Add Study → Fill Form → Save → Study List (Analytics Updated)</p>
        </div>
      </div>
    </div>
  );
};
