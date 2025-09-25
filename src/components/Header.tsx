import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Home } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sprout className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Digital Krishi Officer</h1>
          </div>
          
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 bg-green-700 hover:bg-green-800 px-4 py-2 rounded-lg transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;