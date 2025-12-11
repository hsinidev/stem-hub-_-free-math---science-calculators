import React, { useState } from 'react';

const CylinderVolumeSolver: React.FC = () => {
  const [radius, setRadius] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const r = parseFloat(radius);
    const h = parseFloat(height);

    if (isNaN(r) || isNaN(h) || r <= 0 || h <= 0) {
      setError('Please enter valid positive numbers for radius and height.');
      return;
    }

    const volume = Math.PI * r * r * h;
    setResult(`Volume = ${volume.toFixed(4)}`);
  };

  const clearFields = () => {
    setRadius('');
    setHeight('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter the radius and height of the cylinder to calculate its volume.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="radius" className="block text-sm font-medium text-gray-300">Radius (r)</label>
          <input
            type="number"
            id="radius"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 4"
          />
        </div>
        <div>
          <label htmlFor="height" className="block text-sm font-medium text-gray-300">Height (h)</label>
          <input
            type="number"
            id="height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 10"
          />
        </div>
      </div>
      
      <div className="flex space-x-4">
        <button onClick={handleCalculate} className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Calculate</button>
        <button onClick={clearFields} className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700">Clear</button>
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

export default CylinderVolumeSolver;