import React, { useState } from 'react';
import { MapPin, Search } from 'lucide-react';

const LocationInput = () => {
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      // Handle location submission
      console.log('Location submitted:', location);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <MapPin className="w-6 h-6 text-green-600" />
        <h2 className="text-xl font-semibold text-gray-800">Farmland Location</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your farmland location (e.g., Pune, Maharashtra)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </form>
      
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-sm text-gray-600">Quick locations:</span>
        {['Mumbai', 'Delhi', 'Pune', 'Bangalore', 'Hyderabad'].map((city) => (
          <button
            key={city}
            onClick={() => setLocation(city)}
            className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LocationInput;