import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, ArrowRight } from 'lucide-react';

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="bg-green-600 p-6 rounded-full shadow-lg">
            <Sprout className="w-16 h-16 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-green-800 mb-6 leading-tight">
          Welcome to{' '}
          <span className="text-green-600">Digital Krishi Officer</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-green-700 mb-8 font-medium">
          Your Smart Farming Assistant
        </p>
        
        <div className="mb-12">
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Get instant support for all your farming needs - from market prices to weather advice, 
            subsidies to pest control. Your digital farming companion is here to help.
          </p>
        </div>
        
        <button
          onClick={() => navigate('/dashboard')}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center mx-auto gap-3"
        >
          Get Started
          <ArrowRight className="w-5 h-5" />
        </button>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Sprout className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Smart Advisory</h3>
            <p className="text-sm text-gray-600">AI-powered farming guidance tailored to your needs</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <ArrowRight className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Quick Answers</h3>
            <p className="text-sm text-gray-600">Instant responses to common farming questions</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Sprout className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Local Support</h3>
            <p className="text-sm text-gray-600">Location-based weather and market information</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;