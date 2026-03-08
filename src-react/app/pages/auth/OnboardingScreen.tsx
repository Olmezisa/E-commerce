import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { WireButton } from '../../components/wireframe/WireComponents';
import { BookOpen, FileText, AlertCircle, ArrowRight } from 'lucide-react';

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const steps = [
    {
      icon: BookOpen,
      title: 'Track Your Study Sessions',
      description: 'Log study time, subjects, and topics. Monitor daily progress and build consistent study habits with streak tracking.',
    },
    {
      icon: FileText,
      title: 'Analyze Mock Exams',
      description: 'Enter mock exam results and get automatic net score calculations. Identify weak subjects and track improvement over time.',
    },
    {
      icon: AlertCircle,
      title: 'Manage Your Mistakes',
      description: 'Create a mistake pool, categorize errors by type, and schedule spaced repetition reminders for effective review.',
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  const currentStep = steps[step];
  const Icon = currentStep.icon;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 border-4 border-black rounded-full flex items-center justify-center">
              <Icon size={64} className="text-black" />
            </div>
          </div>

          {/* Content */}
          <h2 className="text-2xl font-bold mb-4 text-center">{currentStep.title}</h2>
          <p className="text-gray-600 text-center mb-8">{currentStep.description}</p>

          {/* Progress Dots */}
          <div className="flex justify-center gap-2 mb-8">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full border-2 border-black ${
                  i === step ? 'bg-black' : 'bg-white'
                }`}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <WireButton fullWidth onClick={handleNext}>
              {step < steps.length - 1 ? (
                <span className="flex items-center justify-center gap-2">
                  Next <ArrowRight size={20} />
                </span>
              ) : (
                'Get Started'
              )}
            </WireButton>
            
            <WireButton fullWidth variant="ghost" onClick={handleSkip}>
              Skip Tutorial
            </WireButton>
          </div>
        </div>
      </div>

      {/* Step Counter */}
      <div className="border-t-2 border-black p-4 text-center">
        <p className="text-sm text-gray-600">Step {step + 1} of {steps.length}</p>
      </div>
    </div>
  );
};
