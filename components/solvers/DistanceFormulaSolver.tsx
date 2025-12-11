import React, { useState } from 'react';

const DistanceFormulaSolver: React.FC = () => {
  const [x1, setX1] = useState('');
  const [y1, setY1] = useState('');
  const [x2, setX2] = useState('');
  const [y2, setY2] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const pX1 = parseFloat(x1);
    const pY1 = parseFloat(y1);
    const pX2 = parseFloat(x2);
    const pY2 = parseFloat(y2);

    if (isNaN(pX1) || isNaN(pY1) || isNaN(pX2) || isNaN(pY2)) {
      setError('Please enter valid numbers for all coordinates.');
      return;
    }

    const distance = Math.sqrt(Math.pow(pX2 - pX1, 2) + Math.pow(pY2 - pY1, 2));
    setResult(`Distance = ${distance.toFixed(4)}`);
  };

  const clearFields = () => {
    setX1('');
    setY1('');
    setX2('');
    setY2('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter the coordinates of two points (x₁, y₁) and (x₂, y₂).</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <fieldset className="border border-gray-600 p-3 rounded-md">
          <legend className="px-2 text-sm text-gray-400">Point 1 (x₁, y₁)</legend>
          <div className="flex gap-2">
            <input type="number" value={x1} onChange={(e) => setX1(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2" placeholder="x₁"/>
            <input type="number" value={y1} onChange={(e) => setY1(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2" placeholder="y₁"/>
          </div>
        </fieldset>
        <fieldset className="border border-gray-600 p-3 rounded-md">
          <legend className="px-2 text-sm text-gray-400">Point 2 (x₂, y₂)</legend>
          <div className="flex gap-2">
            <input type="number" value={x2} onChange={(e) => setX2(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2" placeholder="x₂"/>
            <input type="number" value={y2} onChange={(e) => setY2(e.target.value)} className="w-full bg-gray-700 text-white rounded p-2" placeholder="y₂"/>
          </div>
        </fieldset>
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

export default DistanceFormulaSolver;
