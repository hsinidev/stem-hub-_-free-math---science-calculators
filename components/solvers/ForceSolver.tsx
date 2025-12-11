import React, { useState } from 'react';

const ForceSolver: React.FC = () => {
  const [force, setForce] = useState('');
  const [mass, setMass] = useState('');
  const [acceleration, setAcceleration] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const f = parseFloat(force);
    const m = parseFloat(mass);
    const a = parseFloat(acceleration);

    const numProvided = [f, m, a].filter(val => !isNaN(val)).length;

    if (numProvided !== 2) {
      setError('Please provide exactly two values.');
      return;
    }

    if (!isNaN(m) && !isNaN(a)) {
        if (m < 0) { setError('Mass cannot be negative.'); return; }
        setResult(`Force (F) = ${(m * a).toFixed(4)}`);
    } else if (!isNaN(f) && !isNaN(a)) {
        if (a === 0) { setError('Acceleration cannot be zero for this calculation.'); return; }
        const massResult = f / a;
        if (massResult < 0) { setError('Calculated mass is negative, which is not physically possible with the given inputs.'); return; }
        setResult(`Mass (m) = ${massResult.toFixed(4)}`);
    } else if (!isNaN(f) && !isNaN(m)) {
        if (m === 0) { setError('Mass cannot be zero for this calculation.'); return; }
        if (m < 0) { setError('Mass cannot be negative.'); return; }
        setResult(`Acceleration (a) = ${(f / m).toFixed(4)}`);
    } else {
      setError('Invalid input combination.');
    }
  };

  const clearFields = () => {
    setForce('');
    setMass('');
    setAcceleration('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter any two values of Newton's Second Law (F = ma) to solve for the third. Leave one field blank.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300">Force (F)</label>
          <input type="number" value={force} onChange={(e) => setForce(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="Newtons"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Mass (m)</label>
          <input type="number" value={mass} onChange={(e) => setMass(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="Kilograms"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Acceleration (a)</label>
          <input type="number" value={acceleration} onChange={(e) => setAcceleration(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="m/s²"/>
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

export default ForceSolver;