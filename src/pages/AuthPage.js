import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';

const AuthPage = ({ onNavigate, onAuthSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    userType: 'customer'
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Demo user data
  const demoUsers = [
    {
      email: 'customer@demo.com',
      password: 'demo123',
      firstName: 'John',
      lastName: 'Doe',
      userType: 'customer'
    },
    {
      email: 'tasker@demo.com',
      password: 'demo123',
      firstName: 'Sarah',
      lastName: 'Johnson',
      userType: 'tasker'
    },
    {
      email: 'admin@demo.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      userType: 'admin'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (isSignUp) {
      if (!formData.firstName) {
        newErrors.firstName = 'First name is required';
      }
      if (!formData.lastName) {
        newErrors.lastName = 'Last name is required';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (isSignUp) {
        // For demo, just "create" the account and log them in
        const newUser = {
          ...formData,
          id: Date.now()
        };
        console.log('New user registered:', newUser);
        
        // Store user data in localStorage for demo
        localStorage.setItem('taskly_user', JSON.stringify(newUser));
        
        onAuthSuccess(newUser);
        onNavigate('dashboard');
      } else {
        // Check demo users
        const user = demoUsers.find(u => 
          u.email === formData.email && u.password === formData.password
        );

        if (user) {
          console.log('User authenticated:', user);
          
          // Store user data in localStorage for demo
          localStorage.setItem('taskly_user', JSON.stringify(user));
          
          onAuthSuccess(user);
          
          // Navigate based on user type
          if (user.userType === 'customer') {
            onNavigate('dashboard');
          } else if (user.userType === 'tasker') {
            onNavigate('find-tasks');
          } else {
            onNavigate('home');
          }
        } else {
          setErrors({ auth: 'Invalid email or password' });
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const fillDemoData = (userType) => {
    const demoUser = demoUsers.find(u => u.userType === userType);
    if (demoUser) {
      setFormData({
        email: demoUser.email,
        password: demoUser.password,
        confirmPassword: demoUser.password,
        firstName: demoUser.firstName,
        lastName: demoUser.lastName,
        userType: demoUser.userType
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors duration-200"
          >
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1V8z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Taskly</span>
          </button>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          {isSignUp ? 'Create your account' : 'Sign in to your account'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="font-medium text-primary-600 hover:text-primary-500 transition-colors duration-200"
          >
            {isSignUp ? 'Sign in' : 'Sign up'}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-soft sm:rounded-lg sm:px-10">
          {/* Demo Data Buttons */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Demo Accounts (Click to fill):</h3>
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => fillDemoData('customer')}
                className="text-left justify-start"
              >
                👤 Customer Demo (customer@demo.com / demo123)
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => fillDemoData('tasker')}
                className="text-left justify-start"
              >
                🔧 Tasker Demo (tasker@demo.com / demo123)
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => fillDemoData('admin')}
                className="text-left justify-start"
              >
                👑 Admin Demo (admin@demo.com / admin123)
              </Button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.auth && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <p className="text-sm text-red-600">{errors.auth}</p>
              </div>
            )}

            {isSignUp && (
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  error={errors.firstName}
                  required
                />
                <Input
                  label="Last name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  error={errors.lastName}
                  required
                />
              </div>
            )}

            <Input
              label="Email address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              error={errors.email}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              required
            />

            {isSignUp && (
              <>
                <Input
                  label="Confirm password"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  error={errors.confirmPassword}
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    I want to join as a:
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, userType: 'customer' }))}
                      className={`p-3 border rounded-lg text-sm font-medium transition-all duration-200 ${
                        formData.userType === 'customer'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      👤 Customer
                      <p className="text-xs text-gray-500 mt-1">I need help with tasks</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, userType: 'tasker' }))}
                      className={`p-3 border rounded-lg text-sm font-medium transition-all duration-200 ${
                        formData.userType === 'tasker'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      🔧 Tasker
                      <p className="text-xs text-gray-500 mt-1">I want to earn money helping others</p>
                    </button>
                  </div>
                </div>
              </>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isSignUp ? 'Creating account...' : 'Signing in...'}
                </div>
              ) : (
                isSignUp ? 'Create account' : 'Sign in'
              )}
            </Button>
          </form>

          {!isSignUp && (
            <div className="mt-6">
              <button
                onClick={() => console.log('Forgot password clicked')}
                className="text-sm text-primary-600 hover:text-primary-500 transition-colors duration-200"
              >
                Forgot your password?
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;