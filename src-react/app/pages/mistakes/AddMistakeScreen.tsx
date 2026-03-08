import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireButton,
  WireInput,
  WireSelect,
  WireTextarea,
  WireCard,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { toast } from 'sonner';

export const AddMistakeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { addMistake } = useApp();

  const [formData, setFormData] = useState({
    subject: 'Mathematics',
    topic: '',
    type: 'knowledge' as 'knowledge' | 'attention' | 'time',
    notes: '',
    hasImage: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.topic) newErrors.topic = 'Topic is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    addMistake({
      subject: formData.subject,
      topic: formData.topic,
      type: formData.type,
      status: 'unreviewed',
      date: new Date().toISOString().split('T')[0],
      notes: formData.notes || undefined,
    });

    toast.success('Mistake added successfully!');
    navigate('/mistakes');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/mistakes')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Mistake Pool</span>
        </button>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Add Mistake</h1>
        <p className="text-gray-600 mb-6">Track your mistakes to identify patterns and improve</p>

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
            ]}
          />

          <WireInput
            label="Topic"
            placeholder="e.g., Mol Concept, Derivatives"
            value={formData.topic}
            onChange={(value) => setFormData({ ...formData, topic: value })}
            error={errors.topic}
            required
          />

          <WireCard title="Categorize Mistake Type">
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="mistakeType"
                  checked={formData.type === 'knowledge'}
                  onChange={() => setFormData({ ...formData, type: 'knowledge' })}
                  className="w-4 h-4"
                />
                <div>
                  <p className="font-bold">Knowledge Gap</p>
                  <p className="text-sm text-gray-600">Didn't know the concept or formula</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="mistakeType"
                  checked={formData.type === 'attention'}
                  onChange={() => setFormData({ ...formData, type: 'attention' })}
                  className="w-4 h-4"
                />
                <div>
                  <p className="font-bold">Attention/Careless Error</p>
                  <p className="text-sm text-gray-600">Knew the concept but made a mistake</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="mistakeType"
                  checked={formData.type === 'time'}
                  onChange={() => setFormData({ ...formData, type: 'time' })}
                  className="w-4 h-4"
                />
                <div>
                  <p className="font-bold">Time Issue</p>
                  <p className="text-sm text-gray-600">Ran out of time or rushed</p>
                </div>
              </label>
            </div>
          </WireCard>

          <WireCard title="Upload Image (Optional)">
            <div className="border-2 border-dashed border-gray-400 p-8 text-center hover:border-black hover:bg-gray-50 cursor-pointer">
              <Upload size={32} className="mx-auto mb-2 text-gray-600" />
              <p className="font-medium mb-1">Click to upload image</p>
              <p className="text-sm text-gray-600">Photo of the question or your work</p>
            </div>
          </WireCard>

          <WireTextarea
            label="Solution Notes (Optional)"
            placeholder="Write your understanding of the correct solution..."
            value={formData.notes}
            onChange={(value) => setFormData({ ...formData, notes: value })}
            rows={4}
          />

          <div className="flex gap-3 pt-4">
            <WireButton onClick={handleSave}>
              <Save size={20} className="inline mr-2" />
              Save Mistake
            </WireButton>
            <WireButton variant="ghost" onClick={() => navigate('/mistakes')}>
              Cancel
            </WireButton>
          </div>
        </div>
      </div>
    </div>
  );
};
