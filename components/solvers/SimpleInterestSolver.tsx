import React, { useState } from 'react';

const SimpleInterestSolver: React.FC = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(time);

    if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || r < 0 || t <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      return;
    }

    const interest = p * (r / 100) * t;
    const totalAmount = p + interest;
    
    setResult(`Interest = ${interest.toFixed(2)}, Total Amount = ${totalAmount.toFixed(2)}`);
  };

  const clearFields = () => {
    setPrincipal('');
    setRate('');
    setTime('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Calculate the simple interest (I) earned on a principal amount (P) at a given rate (r) over a period of time (t).</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="principal" className="block text-sm font-medium text-gray-300">Principal (P)</label>
          <input
            type="number"
            id="principal"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 1000"
          />
        </div>
        <div>
          <label htmlFor="rate" className="block text-sm font-medium text-gray-300">Rate (r %)</label>
          <input
            type="number"
            id="rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 5"
          />
        </div>
        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-300">Time (t, in years)</label>
          <input
            type="number"
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
            placeholder="e.g., 2"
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

export default SimpleInterestSolver;