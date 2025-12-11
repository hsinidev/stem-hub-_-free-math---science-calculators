// FIX: Implemented the PolygonCalculator component which was previously a placeholder.
import React, { useState } from 'react';

const PolygonCalculator: React.FC = () => {
  const [sides, setSides] = useState('5');
  const [sideLength, setSideLength] = useState('10');
  const [results, setResults] = useState<{ area: number; perimeter: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    const n = parseInt(sides, 10);
    const s = parseFloat(sideLength);

    if (isNaN(n) || isNaN(s) || n < 3 || s <= 0) {
      setError('Please enter a valid number of sides (>= 3) and a positive side length.');
      return;
    }

    const perimeter = n * s;
    const area = (n * s * s) / (4 * Math.tan(Math.PI / n));

    setResults({ area, perimeter });
  };
  
  const clearFields = () => {
    setSides('5');
    setSideLength('10');
    setResults(null);
    setError(null);
  }

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Regular Polygon Calculator</h3>
      <form onSubmit={handleCalculate} className="space-y-4">
        <div>
          <label htmlFor="poly-sides" className="block text-sm font-medium text-gray-300">Number of Sides</label>
          <input type="number" id="poly-sides" value={sides} onChange={(e) => setSides(e.target.value)} className="mt-1 w-full bg-gray-800 p-2 rounded-md" placeholder="e.g., 5" />
        </div>
        <div>
          <label htmlFor="poly-length" className="block text-sm font-medium text-gray-300">Side Length</label>
          <input type="number" id="poly-length" value={sideLength} onChange={(e) => setSideLength(e.target.value)} className="mt-1 w-full bg-gray-800 p-2 rounded-md" placeholder="e.g., 10" />
        </div>
        <div className="flex space-x-4 pt-2">
          <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Calculate</button>
          <button type="button" onClick={clearFields} className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700">Clear</button>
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
              <p className="text-gray-400 text-sm">Perimeter</p>
              <p className="text-2xl font-bold text-green-400">{results.perimeter.toFixed(4)}</p>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Results will appear here.</p>
        )}
      </div>
    </div>
  );
};

export default PolygonCalculator;
