import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import useStore from '../store';
import { Mail, Lock } from 'lucide-react';

// Zod schema for signup
const signupSchema = z
  .object({
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Invalid email address'),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(50, 'Password cannot exceed 50 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: 'onChange',
  });
  const { signup } = useStore();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    signup(data.email, data.password);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-gray-50 to-blue-200 flex items-center justify-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl transform transition-all duration-500 animate-slide-up">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
            Create Account
          </h1>
          <div className="mt-2 h-1 w-20 mx-auto bg-gradient-underline rounded-full" />
          <p className="mt-2 text-sm text-gray-500 animate-fade-in">
            Join us today
          </p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="relative">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>
            <div className="mt-2 relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Mail className="h-5 w-5" />
              </span>
              <input
                id="email"
                type="email"
                {...register('email')}
                className={`block w-full pl-10 pr-4 py-3 bg-white/50 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all duration-300 ${
                  errors.email
                    ? 'border-red-500'
                    : isValid
                    ? 'border-blue-500'
                    : 'border-gray-200'
                } hover:border-blue-400`}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && (
              <p className="mt-2 text-sm text-red-500 animate-fade-in">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="mt-2 relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock className="h-5 w-5" />
              </span>
              <input
                id="password"
                type="password"
                {...register('password')}
                className={`block w-full pl-10 pr-4 py-3 bg-white/50 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all duration-300 ${
                  errors.password
                    ? 'border-red-500'
                    : isValid
                    ? 'border-blue-500'
                    : 'border-gray-200'
                } hover:border-blue-400`}
                placeholder="••••••"
              />
            </div>
            {errors.password && (
              <p className="mt-2 text-sm text-red-500 animate-fade-in">
                {errors.password.message}
              </p>
            )}
          </div>
          <div className="relative">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <div className="mt-2 relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                <Lock className="h-5 w-5" />
              </span>
              <input
                id="confirmPassword"
                type="password"
                {...register('confirmPassword')}
                className={`block w-full pl-10 pr-4 py-3 bg-white/50 border-2 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all duration-300 ${
                  errors.confirmPassword
                    ? 'border-red-500'
                    : isValid
                    ? 'border-blue-500'
                    : 'border-gray-200'
                } hover:border-blue-400`}
                placeholder="••••••"
              />
            </div>
            {errors.confirmPassword && (
              <p className="mt-2 text-sm text-red-500 animate-fade-in">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full py-3 px-4 font-semibold rounded-xl text-white transition-all duration-300 transform hover:scale-105 ${
              isValid
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-300 animate-pulse-glow'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Sign Up
          </button>
        </form>
        <div className="text-center space-y-3">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-200"
            >
              Log in
            </Link>
          </p>
          <p className="text-sm text-gray-600">
            <Link
              to="/"
              className="text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-200"
            >
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;