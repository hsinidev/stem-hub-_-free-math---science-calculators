import React, { useState } from 'react';

const CircumferenceSolver: React.FC = () => {
  const [radius, setRadius] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const r = parseFloat(radius);
    if (isNaN(r) || r <= 0) {
      setError('Please enter a valid positive number for the radius.');
      return;
    }

    const circumference = 2 * Math.PI * r;
    setResult(`Circumference = ${circumference.toFixed(4)}`);
  };

  const clearFields = () => {
    setRadius('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter the radius of the circle to calculate its circumference.</p>
      
      <div>
        <label htmlFor="radius-circumference" className="block text-sm font-medium text-gray-300">Radius (r)</label>
        <input
          type="number"
          id="radius-circumference"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
          className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
          placeholder="e.g., 5"
        />
      </div>
      
      <div className="flex space-x-4">
        <button
          onClick={handleCalculate}
          className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-colors"
        >
          Calculate
        </button>
        <button
          onClick={clearFields}
          className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-900 transition-colors"
        >
          Clear
        </button>
      </div>

      {error && <p className="text-red-400 text-center">{error}</p>}
      {result && (
        <div className="mt-4 p-4 bg-gray-800 rounded-lg text-center">
          <p className="text-gray-300">Result:</p>
          <p className="text-xl font-bold text-green-400">{result}</p>
        </div>
      )}
    </div>
  );
};

export default CircumferenceSolver;
