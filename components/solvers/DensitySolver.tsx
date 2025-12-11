import React, { useState } from 'react';

const DensitySolver: React.FC = () => {
  const [density, setDensity] = useState('');
  const [mass, setMass] = useState('');
  const [volume, setVolume] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const d = parseFloat(density);
    const m = parseFloat(mass);
    const v = parseFloat(volume);

    const numProvided = [d, m, v].filter(val => !isNaN(val) && val > 0).length;

    if (numProvided !== 2) {
      setError('Please provide exactly two positive values.');
      return;
    }

    if (!isNaN(m) && !isNaN(v)) {
        setResult(`Density (ρ) = ${(m / v).toFixed(4)}`);
    } else if (!isNaN(d) && !isNaN(v)) {
        setResult(`Mass (m) = ${(d * v).toFixed(4)}`);
    } else if (!isNaN(d) && !isNaN(m)) {
        setResult(`Volume (V) = ${(m / d).toFixed(4)}`);
    } else {
      setError('Invalid input combination.');
    }
  };

  const clearFields = () => {
    setDensity('');
    setMass('');
    setVolume('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter any two values of the density formula (ρ = m/V) to solve for the third. Leave one field blank.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300">Density (ρ)</label>
          <input type="number" value={density} onChange={(e) => setDensity(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., kg/m³"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Mass (m)</label>
          <input type="number" value={mass} onChange={(e) => setMass(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., kg"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Volume (V)</label>
          <input type="number" value={volume} onChange={(e) => setVolume(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., m³"/>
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

export default DensitySolver;
