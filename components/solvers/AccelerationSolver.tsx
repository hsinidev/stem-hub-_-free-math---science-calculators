import React, { useState } from 'react';

const AccelerationSolver: React.FC = () => {
  const [initialV, setInitialV] = useState('');
  const [finalV, setFinalV] = useState('');
  const [time, setTime] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const vi = parseFloat(initialV);
    const vf = parseFloat(finalV);
    const t = parseFloat(time);

    if (isNaN(vi) || isNaN(vf) || isNaN(t)) {
      setError('Please enter valid numbers for all fields.');
      return;
    }
    if (t <= 0) {
        setError('Time must be a positive number.');
        return;
    }

    const acceleration = (vf - vi) / t;
    setResult(`Acceleration = ${acceleration.toFixed(4)}`);
  };
  
  const clearFields = () => {
      setInitialV('');
      setFinalV('');
      setTime('');
      setResult(null);
      setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Calculate acceleration (a) using initial velocity (vᵢ), final velocity (vբ), and time (t).</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300">Initial Velocity (vᵢ)</label>
          <input type="number" value={initialV} onChange={(e) => setInitialV(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., 0"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Final Velocity (vբ)</label>
          <input type="number" value={finalV} onChange={(e) => setFinalV(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., 20"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Time (t)</label>
          <input type="number" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., 10"/>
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

export default AccelerationSolver;
