/**
 * Login form component with validation
 */
import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, Smartphone } from 'lucide-react';
import SocialLoginButtons from './SocialLoginButtons';

interface LoginFormProps {
  onSuccess: () => void;
  onSwitchToRegister: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, onSwitchToRegister }) => {
  console.log('🔧 LoginForm rendered with onSuccess:', typeof onSuccess);
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = loginMethod === 'email' ? 'Email is required' : 'Phone number is required';
    } else if (loginMethod === 'email' && !/\S+@\S+\.\S+/.test(formData.emailOrPhone)) {
      newErrors.emailOrPhone = 'Please enter a valid email address';
    } else if (loginMethod === 'phone' && !/^\+?[\d\s-()]+$/.test(formData.emailOrPhone)) {
      newErrors.emailOrPhone = 'Please enter a valid phone number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      // Check for test credentials first
      if (formData.emailOrPhone === '1' && formData.password === '1') {
        // Test user credentials (simple demo)
        const testUser = {
          id: 'test_user_1',
          username: '1',
          displayName: 'جوده صبري',
          avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/385dc305-859a-46b1-acd8-23dde34527ba.jpg',
          verified: true,
          followers: 1250,
          following: 89,
          followersList: [],
          followingList: [],
          coins: 1000000, // 1M coins for demo
          isLiveStreaming: false
        };
        localStorage.setItem('bikBokUser', JSON.stringify(testUser));
        console.log('Test login successful');
        onSuccess();
        return;
      } else if (formData.emailOrPhone === 'GoodaSabry' && formData.password === '123456') {
        // New GoodaSabry demo account
        const goodaUser = {
          id: 'gooda_user_1',
          username: 'GoodaSabry',
          displayName: 'جوده صبري',
          avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/e842135e-b9df-4878-8a04-7799ad5d5621.jpg',
          verified: true,
          followers: 1250,
          following: 200,
          followersList: [],
          followingList: [],
          coins: 22000000, // 22M coins
          isLiveStreaming: false
        };
        localStorage.setItem('bikBokUser', JSON.stringify(goodaUser));
        console.log('GoodaSabry login successful');
        onSuccess();
        return;
      }
      
      // Regular authentication simulation
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Login successful:', formData);
      onSuccess();
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    console.log(`📝 Input changed: ${field} = "${value}"`);
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear errors for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    
    // Clear general errors when user starts typing
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: '' }));
    }
    
    // Auto-detect login method based on input
    if (field === 'emailOrPhone') {
      if (/^[+]?[\d\s-()]+$/.test(value) && value.length > 5) {
        console.log('🔄 Switching to phone mode');
        setLoginMethod('phone');
      } else if (value.includes('@') || value === '1') {
        console.log('🔄 Switching to email mode');
        setLoginMethod('email');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Login Method Toggle */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button
          type="button"
          onClick={() => setLoginMethod('email')}
          className={`flex-1 flex items-center justify-center py-2 px-3 rounded-md transition-colors ${
            loginMethod === 'email'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Mail className="w-4 h-4 mr-2" />
          Email
        </button>
        <button
          type="button"
          onClick={() => setLoginMethod('phone')}
          className={`flex-1 flex items-center justify-center py-2 px-3 rounded-md transition-colors ${
            loginMethod === 'phone'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Smartphone className="w-4 h-4 mr-2" />
          Phone
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Demo Credentials */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
          <div className="text-blue-800 text-sm space-y-1">
            <p>
              <strong>Demo Login Options:</strong>
            </p>
            <div className="pl-2 space-y-1">
              <p>• <strong>Simple:</strong> Username: <code className="bg-blue-100 px-1 rounded">1</code> | Password: <code className="bg-blue-100 px-1 rounded">1</code></p>
              <p>• <strong>Phone:</strong> Username: <code className="bg-blue-100 px-1 rounded">01111222691</code> | Password: <code className="bg-blue-100 px-1 rounded">01111222691</code></p>
            </div>
          </div>
        </div>

        {/* Email/Phone Input */}
        <div>
          <div className="relative">
            <input
              type={loginMethod === 'email' ? 'email' : 'tel'}
              placeholder={loginMethod === 'email' ? 'Email address' : 'Phone number'}
              value={formData.emailOrPhone}
              onChange={(e) => handleInputChange('emailOrPhone', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors ${
                errors.emailOrPhone ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            <div className="absolute right-3 top-3.5">
              {loginMethod === 'email' ? (
                <Mail className="w-5 h-5 text-gray-400" />
              ) : (
                <Smartphone className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
          {errors.emailOrPhone && (
            <p className="text-red-500 text-sm mt-1">{errors.emailOrPhone}</p>
          )}
        </div>

        {/* Password Input */}
        <div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors pr-12 ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
            <div className="absolute right-10 top-3.5">
              <Lock className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            className="text-sm text-red-500 hover:text-red-600 transition-colors"
          >
            Forgot password?
          </button>
        </div>

        {/* General Error */}
        {errors.general && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-600 text-sm text-center">{errors.general}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Logging in...
            </div>
          ) : (
            'Log in'
          )}
        </button>

        {/* Debug: Quick Test Login */}
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={async () => {
              console.log('🚀 Quick test login (1/1)');
              setFormData({ emailOrPhone: '1', password: '1' });
              setErrors({});
              // Trigger login immediately
              setIsLoading(true);
              try {
                const testUser = {
                  id: 'test_user_1',
                  username: '1',
                  displayName: 'جوده صبري',
                  avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/9d587d78-ae12-4bc8-84b8-177c7226cb2e.jpg',
                  verified: true,
                  followers: 1250,
                  following: 89,
                  followersList: [],
                  followingList: [],
                  coins: 1000000,
                  isLiveStreaming: false
                };
                localStorage.setItem('bikBokUser', JSON.stringify(testUser));
                await new Promise(resolve => setTimeout(resolve, 500));
                onSuccess();
              } catch (error) {
                console.error('Quick login error:', error);
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading}
            className="flex-1 bg-green-500 text-white py-2 px-3 rounded text-sm hover:bg-green-600 disabled:opacity-50 transition-colors"
          >
            🚀 Quick Login (1)
          </button>
          <button
            type="button"
            onClick={async () => {
              console.log('🚀 Quick test login (phone)');
              setFormData({ emailOrPhone: '01111222691', password: '01111222691' });
              setErrors({});
              // Trigger login immediately
              setIsLoading(true);
              try {
                const phoneTestUser = {
                  id: 'phone_user_1',
                  username: '01111222691',
                  displayName: 'جوده صبري',
                  avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/b158e1e5-f069-4bfa-8d13-c342baf4dad4.jpg',
                  verified: false,
                  followers: 892,
                  following: 156,
                  followersList: [],
                  followingList: [],
                  coins: 250,
                  isLiveStreaming: false
                };
                localStorage.setItem('bikBokUser', JSON.stringify(phoneTestUser));
                await new Promise(resolve => setTimeout(resolve, 500));
                onSuccess();
              } catch (error) {
                console.error('Quick phone login error:', error);
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading}
            className="flex-1 bg-purple-500 text-white py-2 px-3 rounded text-sm hover:bg-purple-600 disabled:opacity-50 transition-colors"
          >
            📱 Quick Login (Phone)
          </button>
          <button
            type="button"
            onClick={async () => {
              console.log('⭐ Quick test login (GoodaSabry)');
              setFormData({ emailOrPhone: 'GoodaSabry', password: '123456' });
              setErrors({});
              setIsLoading(true);
              try {
                const goodaUser = {
                  id: 'gooda_user_1',
                  username: 'GoodaSabry',
                  displayName: 'جوده صبري',
                  avatar: 'https://pub-cdn.sider.ai/u/U05XH9JLN0R/web-coder/68860a0494baea4807ec59ec/resource/e842135e-b9df-4878-8a04-7799ad5d5621.jpg',
                  verified: true,
                  followers: 1250,
                  following: 200,
                  followersList: [],
                  followingList: [],
                  coins: 22000000,
                  isLiveStreaming: false
                };
                localStorage.setItem('bikBokUser', JSON.stringify(goodaUser));
                await new Promise(resolve => setTimeout(resolve, 500));
                onSuccess();
              } catch (error) {
                console.error('Quick Gooda login error:', error);
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading}
            className="flex-1 bg-amber-500 text-white py-2 px-3 rounded text-sm hover:bg-amber-600 disabled:opacity-50 transition-colors"
          >
            ⭐ Quick Login (Gooda)
          </button>
        </div>
      </form>

      {/* Social Login */}
      <SocialLoginButtons onSuccess={onSuccess} />

      {/* Switch to Register */}
      <div className="text-center pt-4 border-t border-gray-200">
        <p className="text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-red-500 hover:text-red-600 font-medium transition-colors"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;