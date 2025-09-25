import React from 'react';
import Header from './Header';
import LocationInput from './LocationInput';
import QuickQuestions from './QuickQuestions';
import ChatBot from './ChatBot';
import RecentlyAskedQuestions from './RecentlyAskedQuestions';

const Dashboard = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        <LocationInput />
        <QuickQuestions />
        <ChatBot />
        <RecentlyAskedQuestions />
      </div>
    </div>
  );
};

export default Dashboard;