import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store';
import { LogOut, LogIn, UserPlus } from 'lucide-react';

function Home() {
  const { user, clearUser } = useStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-gray-50 to-blue-200 flex flex-col items-center justify-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl transform transition-all duration-500 animate-slide-up">
        <div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
            Welcome to My App
          </h1>
          <div className="mt-2 h-1 w-20 mx-auto bg-gradient-underline rounded-full" />
          <p className="mt-2 text-sm text-gray-500 animate-fade-in">
            Your journey starts here
          </p>
        </div>
        {user ? (
          <div className="space-y-6">
            <p className="text-lg text-gray-700">
              Hello,{' '}
              <span className="font-semibold text-blue-600">{user.email}</span>!
            </p>
            <button
              onClick={clearUser}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white font-semibold rounded-xl hover:from-red-700 hover:to-red-900 focus:ring-4 focus:ring-red-300 transition-all duration-300 transform hover:scale-105"
            >
              <LogOut className="h-5 w-5 mr-2" />
              Log Out
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-lg text-gray-600">
              Please log in or sign up to continue.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/login"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-300 transition-all duration-300 transform hover:scale-105"
              >
                <LogIn className="h-5 w-5 mr-2" />
                Login
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-800 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-900 focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
              >
                <UserPlus className="h-5 w-5 mr-2" />
                Signup
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;