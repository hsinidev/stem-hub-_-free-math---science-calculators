import React, { useState } from 'react';

const KineticEnergySolver: React.FC = () => {
  const [mass, setMass] = useState('');
  const [velocity, setVelocity] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const m = parseFloat(mass);
    const v = parseFloat(velocity);

    if (isNaN(m) || isNaN(v) || m <= 0) {
      setError('Please enter a positive mass and a valid velocity.');
      return;
    }

    const energy = 0.5 * m * v * v;
    setResult(`Kinetic Energy = ${energy.toFixed(4)}`);
  };

  const clearFields = () => {
    setMass('');
    setVelocity('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Calculate the kinetic energy (KE) from mass (m) and velocity (v).</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="mass" className="block text-sm font-medium text-gray-300">Mass (m)</label>
          <input
            type="number"
            id="mass"
            value={mass}
            onChange={(e) => setMass(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 10"
          />
        </div>
        <div>
          <label htmlFor="velocity" className="block text-sm font-medium text-gray-300">Velocity (v)</label>
          <input
            type="number"
            id="velocity"
            value={velocity}
            onChange={(e) => setVelocity(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 5"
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

export default KineticEnergySolver;