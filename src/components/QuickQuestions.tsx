import React from 'react';
import { TrendingUp, CloudRain, Coins, Bug } from 'lucide-react';

const QuickQuestions = () => {
  const questions = [
    {
      id: 1,
      title: 'Market Prices',
      description: 'Current market prices of crops',
      icon: TrendingUp,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      id: 2,
      title: 'Weather Advice',
      description: 'Weather conditions based on location',
      icon: CloudRain,
      color: 'bg-cyan-500',
      hoverColor: 'hover:bg-cyan-600'
    },
    {
      id: 3,
      title: 'Subsidies',
      description: 'Government schemes for farmers',
      icon: Coins,
      color: 'bg-yellow-500',
      hoverColor: 'hover:bg-yellow-600'
    },
    {
      id: 4,
      title: 'Pest Control',
      description: 'Identify and treat crop diseases',
      icon: Bug,
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600'
    }
  ];

  const handleQuestionClick = (title: string) => {
    console.log(`Clicked on: ${title}`);
    // Handle quick question click
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">QUICK QUESTIONS</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {questions.map((question) => {
          const IconComponent = question.icon;
          return (
            <button
              key={question.id}
              onClick={() => handleQuestionClick(question.title)}
              className={`${question.color} ${question.hoverColor} text-white p-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl`}
            >
              <div className="flex flex-col items-center text-center">
                <IconComponent className="w-12 h-12 mb-3" />
                <h3 className="font-semibold text-lg mb-2">{question.title}</h3>
                <p className="text-sm opacity-90">{question.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickQuestions;