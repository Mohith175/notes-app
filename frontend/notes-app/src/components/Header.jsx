// src/components/Header.js
import React from 'react';
import { LogOut, User } from 'lucide-react';

const Header = ({ user, logout, navigate, setCurrentView }) => {
  const handleTitleClick = () => {
    navigate('/');
    if (user) {
      setCurrentView('notes');
    } else {
      setCurrentView('login');
    }
  };

  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
          onClick={handleTitleClick}
        >
          📝 Notes App
        </h1>
        {user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <User size={16} />
              <span className="text-sm font-medium">{user.username}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-red-600 transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;