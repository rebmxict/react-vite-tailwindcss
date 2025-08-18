import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import useStore from '../store';

function Layout() {
  const { user, clearUser } = useStore();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 p-4 text-white">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="font-bold text-lg">
            My App
          </Link>
          <div className="space-x-4">
            {user ? (
              <>
                <span className="text-sm">Hello, {user.email}</span>
                <button
                  onClick={clearUser}
                  className="text-white hover:underline"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/posts" className="hover:underline">
                  Posts
                </Link>
                <Link to="/login" className="hover:underline">
                  Login
                </Link>
                <Link to="/signup" className="hover:underline">
                  Signup
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;