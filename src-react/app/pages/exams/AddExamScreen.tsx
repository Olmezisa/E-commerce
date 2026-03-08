import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireButton,
  WireInput,
  WireSelect,
  WireCard,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface SubjectScore {
  name: string;
  correct: string;
  incorrect: string;
  blank: string;
}

export const AddExamScreen: React.FC = () => {
  const navigate = useNavigate();
  const { addMockExam } = useApp();

  const [examType, setExamType] = useState<'TYT' | 'AYT'>('TYT');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [subjects, setSubjects] = useState<SubjectScore[]>([
    { name: 'Turkish', correct: '', incorrect: '', blank: '' },
    { name: 'Mathematics', correct: '', incorrect: '', blank: '' },
    { name: 'Science', correct: '', incorrect: '', blank: '' },
  ]);

  const [errors, setErrors] = useState<string[]>([]);

  const updateSubject = (index: number, field: keyof SubjectScore, value: string) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const calculateNet = (correct: string, incorrect: string): number => {
    const c = Number(correct) || 0;
    const i = Number(incorrect) || 0;
    return Math.max(0, c - (i / 4));
  };

  const validate = () => {
    const newErrors: string[] = [];
    
    subjects.forEach((subject, i) => {
      const correct = Number(subject.correct);
      const incorrect = Number(subject.incorrect);
      const blank = Number(subject.blank);
      const total = correct + incorrect + blank;
      
      if (isNaN(correct) || isNaN(incorrect) || isNaN(blank)) {
        newErrors.push(`${subject.name}: All fields must be numbers`);
      }
      
      if (correct < 0 || incorrect < 0 || blank < 0) {
        newErrors.push(`${subject.name}: Values cannot be negative`);
      }
    });
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    const processedSubjects = subjects.map(s => ({
      name: s.name,
      correct: Number(s.correct) || 0,
      incorrect: Number(s.incorrect) || 0,
      blank: Number(s.blank) || 0,
      net: calculateNet(s.correct, s.incorrect),
    }));

    const totalNet = processedSubjects.reduce((acc, s) => acc + s.net, 0);

    addMockExam({
      type: examType,
      date,
      subjects: processedSubjects,
      totalNet,
    });

    toast.success('Mock exam result saved!');
    navigate('/exams');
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
        <h1 className="text-2xl font-bold mb-2">Enter Mock Exam Results</h1>
        <p className="text-gray-600 mb-6">Input your exam scores for automatic net calculation</p>

        {/* Exam Type and Date */}
        <WireCard className="mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <WireSelect
              label="Exam Type"
              value={examType}
              onChange={(value) => setExamType(value as 'TYT' | 'AYT')}
              options={[
                { value: 'TYT', label: 'TYT (Basic Proficiency Test)' },
                { value: 'AYT', label: 'AYT (Field Proficiency Test)' },
              ]}
            />
            <WireInput
              label="Date"
              type="date"
              value={date}
              onChange={setDate}
              required
            />
          </div>
        </WireCard>

        {/* Subject Scores */}
        <WireCard title="Subject Scores" className="mb-6">
          <div className="space-y-6">
            {subjects.map((subject, index) => {
              const net = calculateNet(subject.correct, subject.incorrect);
              return (
                <div key={index} className="border-2 border-black p-4">
                  <h3 className="font-bold mb-3">{subject.name}</h3>
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <WireInput
                      label="Correct"
                      type="number"
                      placeholder="0"
                      value={subject.correct}
                      onChange={(value) => updateSubject(index, 'correct', value)}
                    />
                    <WireInput
                      label="Incorrect"
                      type="number"
                      placeholder="0"
                      value={subject.incorrect}
                      onChange={(value) => updateSubject(index, 'incorrect', value)}
                    />
                    <WireInput
                      label="Blank"
                      type="number"
                      placeholder="0"
                      value={subject.blank}
                      onChange={(value) => updateSubject(index, 'blank', value)}
                    />
                  </div>
                  <div className="p-2 border-t-2 border-black bg-gray-50">
                    <p className="text-sm">
                      <span className="font-medium">Net Score:</span>{' '}
                      <span className="font-bold text-lg">{net.toFixed(2)}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total Net */}
          <div className="mt-6 p-4 border-2 border-black bg-black text-white">
            <div className="flex items-center justify-between">
              <span className="font-bold text-lg">Total Net Score:</span>
              <span className="font-bold text-2xl">
                {subjects.reduce((acc, s) => acc + calculateNet(s.correct, s.incorrect), 0).toFixed(2)}
              </span>
            </div>
          </div>
        </WireCard>

        {/* Validation Errors */}
        {errors.length > 0 && (
          <div className="mb-6 p-4 border-2 border-red-600 bg-red-50">
            <div className="flex items-start gap-2">
              <AlertCircle size={20} className="text-red-600 mt-0.5" />
              <div>
                <p className="font-bold mb-2">Validation Errors:</p>
                <ul className="text-sm space-y-1">
                  {errors.map((error, i) => (
                    <li key={i}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <WireButton onClick={handleSave}>
            <Save size={20} className="inline mr-2" />
            Save Exam Results
          </WireButton>
          <WireButton variant="ghost" onClick={() => navigate('/exams')}>
            Cancel
          </WireButton>
        </div>
      </div>
    </div>
  );
};
