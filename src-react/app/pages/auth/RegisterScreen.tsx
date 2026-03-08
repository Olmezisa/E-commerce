import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import { WireButton, WireInput, WireCheckbox } from '../../components/wireframe/WireComponents';
import { ArrowLeft } from 'lucide-react';

export const RegisterScreen: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useApp();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    consent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.username) newErrors.username = 'Username is required';
    if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';
    
    if (!formData.email) newErrors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.consent) newErrors.consent = 'You must agree to the terms';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    register(formData.username, formData.email, formData.password);
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/welcome')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back</span>
        </button>
      </div>

      <div className="max-w-md mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2">Create Account</h1>
        <p className="text-gray-600 mb-6">Join YKS Coaching to start your preparation journey</p>

        <div className="space-y-4">
          <WireInput
            label="Username"
            placeholder="Choose a username"
            value={formData.username}
            onChange={(value) => setFormData({ ...formData, username: value })}
            error={errors.username}
            required
          />

          <WireInput
            label="Email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            error={errors.email}
            required
          />

          <WireInput
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={(value) => setFormData({ ...formData, password: value })}
            error={errors.password}
            required
          />

          <WireInput
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={(value) => setFormData({ ...formData, confirmPassword: value })}
            error={errors.confirmPassword}
            required
          />

          <div>
            <WireCheckbox
              label="I agree to the Terms of Service and Privacy Policy"
              checked={formData.consent}
              onChange={(checked) => setFormData({ ...formData, consent: checked })}
            />
            {errors.consent && <p className="text-sm text-red-600 mt-1">{errors.consent}</p>}
          </div>

          <WireButton fullWidth onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </WireButton>

          <div className="text-center text-sm">
            <span className="text-gray-600">Already have an account? </span>
            <button onClick={() => navigate('/login')} className="font-medium underline">
              Login
            </button>
          </div>
        </div>

        {/* Error State Example */}
        {Object.keys(errors).length > 0 && (
          <div className="mt-4 p-3 border-2 border-red-600 bg-red-50">
            <p className="font-medium text-sm">Please fix the errors above</p>
          </div>
        )}
      </div>
    </div>
  );
};
