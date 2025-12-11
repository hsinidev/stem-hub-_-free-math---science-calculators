// FIX: Implemented the CircleCalculator component which was previously a placeholder.
import React, { useState } from 'react';

const CircleCalculator: React.FC = () => {
  const [radius, setRadius] = useState('');
  const [results, setResults] = useState<{ area: number; circumference: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    const r = parseFloat(radius);
    if (isNaN(r) || r <= 0) {
      setError('Please enter a valid positive radius.');
      return;
    }

    const area = Math.PI * r * r;
    const circumference = 2 * Math.PI * r;

    setResults({ area, circumference });
  };

  const clearFields = () => {
    setRadius('');
    setResults(null);
    setError(null);
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Circle Calculator</h3>
      <form onSubmit={handleCalculate} className="space-y-4">
        <div>
          <label htmlFor="circle-radius" className="block text-sm font-medium text-gray-300">Radius</label>
          <input
            type="number"
            id="circle-radius"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 5"
          />
        </div>
        <div className="flex space-x-4 pt-2">
          <button type="submit" className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Calculate</button>
          <button type="button" onClick={clearFields} className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700">Clear</button>
        </div>
      </form>

      <div className="mt-6 flex-grow flex items-center justify-center">
        {error ? (
          <p className="text-red-400 text-center">{error}</p>
        ) : results ? (
          <div className="text-center space-y-4">
            <div>
              <p className="text-gray-400 text-sm">Area</p>
              <p className="text-2xl font-bold text-green-400">{results.area.toFixed(4)}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Circumference</p>
              <p className="text-2xl font-bold text-green-400">{results.circumference.toFixed(4)}</p>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Results will appear here.</p>
        )}
      </div>
    </div>
  );
};

export default CircleCalculator;
