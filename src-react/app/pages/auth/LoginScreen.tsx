import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import { WireButton, WireInput } from '../../components/wireframe/WireComponents';
import { ArrowLeft } from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const { login, state } = useApp();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const handleSubmit = async () => {
    setErrors({});
    setLoginError('');
    
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate invalid credentials
    if (formData.email === 'wrong@example.com') {
      setLoginError('Invalid email or password');
      setIsLoading(false);
      return;
    }
    
    login(formData.email, formData.password);
    navigate('/dashboard');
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
        <h1 className="text-2xl font-bold mb-2">Login</h1>
        <p className="text-gray-600 mb-6">Welcome back! Continue your preparation</p>

        <div className="space-y-4">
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
            placeholder="Enter your password"
            value={formData.password}
            onChange={(value) => setFormData({ ...formData, password: value })}
            error={errors.password}
            required
          />

          <div className="text-right">
            <button onClick={() => navigate('/forgot-password')} className="text-sm underline hover:no-underline">
              Forgot password?
            </button>
          </div>

          {/* Invalid Credentials State */}
          {loginError && (
            <div className="p-3 border-2 border-red-600 bg-red-50">
              <p className="font-medium text-sm">{loginError}</p>
            </div>
          )}

          <WireButton fullWidth onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </WireButton>

          <div className="text-center text-sm">
            <span className="text-gray-600">Don't have an account? </span>
            <button onClick={() => navigate('/register')} className="font-medium underline">
              Create Account
            </button>
          </div>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 border-2 border-gray-300 bg-gray-50">
          <p className="text-xs font-medium mb-2">DEMO CREDENTIALS:</p>
          <p className="text-xs text-gray-600">Use any email/password to login</p>
          <p className="text-xs text-gray-600 mt-1">Try "wrong@example.com" to see error state</p>
        </div>
      </div>
    </div>
  );
};
