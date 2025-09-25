import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const RecentlyAskedQuestions = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "What is the best fertilizer for rice?",
      answer: "Use nitrogen-based fertilizers like urea during the early growth stages. Apply 120-150 kg N/ha in split doses - 50% at transplanting, 25% at tillering, and 25% at panicle initiation stage."
    },
    {
      id: 2,
      question: "How to control pests in wheat crop?",
      answer: "Apply recommended pesticides such as chlorpyrifos and follow integrated pest management practices. Monitor for aphids, termites, and other common pests regularly."
    },
    {
      id: 3,
      question: "What subsidies are available for irrigation systems?",
      answer: "The government offers subsidies under the PMKSY scheme for drip and sprinkler irrigation. Farmers can get up to 55% subsidy for small farmers and 45% for other farmers."
    },
    {
      id: 4,
      question: "What are today's market prices for soybeans?",
      answer: "Soybeans are currently selling at ₹4,200 per quintal (example value). Prices vary by location and quality. Check your local mandi for current rates."
    },
    {
      id: 5,
      question: "Which crops are best to grow in kharif season?",
      answer: "Common crops include rice, maize, bajra, cotton, sugarcane, and pulses like arhar and moong. Choice depends on your soil type, water availability, and local climate."
    },
    {
      id: 6,
      question: "How can I protect my crops from heavy rains?",
      answer: "Use proper drainage systems and raised beds to prevent waterlogging. Install field drains, practice contour farming, and choose flood-resistant varieties when possible."
    },
    {
      id: 7,
      question: "What government schemes support organic farming?",
      answer: "Schemes like PKVY (Paramparagat Krishi Vikas Yojana) provide support for organic farming with ₹50,000 per hectare over 3 years including certification costs."
    },
    {
      id: 8,
      question: "What is the ideal sowing time for wheat in North India?",
      answer: "Mid-November to early December is recommended for best yield. Late sowing reduces yield potential due to heat stress during grain filling stage."
    }
  ];

  const toggleExpansion = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-3 mb-6">
        <MessageSquare className="w-6 h-6 text-green-600" />
        <h2 className="text-2xl font-bold text-gray-800">Recently Asked Questions</h2>
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq) => (
          <div key={faq.id} className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleExpansion(faq.id)}
              className="w-full p-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800 pr-4">{faq.question}</span>
              {expandedId === faq.id ? (
                <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
              )}
            </button>
            
            {expandedId === faq.id && (
              <div className="px-4 pb-4 text-gray-600 bg-gray-50">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          Have more questions? Use the chatbot above to get personalized answers for your farming needs.
        </p>
      </div>
    </div>
  );
};

export default RecentlyAskedQuestions;