import React, { useState } from 'react';

const CompoundInterestSolver: React.FC = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [compounds, setCompounds] = useState('12'); // Default to monthly
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const t = parseFloat(time);
    const n = parseInt(compounds, 10);

    if (isNaN(p) || isNaN(r) || isNaN(t) || isNaN(n) || p <= 0 || r < 0 || t <= 0 || n <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      return;
    }

    const amount = p * Math.pow(1 + (r / 100) / n, n * t);
    const interest = amount - p;
    
    setResult(`Total Amount = ${amount.toFixed(2)}, Total Interest = ${interest.toFixed(2)}`);
  };

  const clearFields = () => {
    setPrincipal('');
    setRate('');
    setTime('');
    setCompounds('12');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Calculate the future value of an investment with compound interest.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300">Principal (P)</label>
          <input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., 1000"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Annual Rate (r %)</label>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., 5"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Time (t, in years)</label>
          <input type="number" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="e.g., 10"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Compounds per year (n)</label>
          <select value={compounds} onChange={(e) => setCompounds(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2">
            <option value="1">Annually</option>
            <option value="2">Semi-Annually</option>
            <option value="4">Quarterly</option>
            <option value="12">Monthly</option>
            <option value="52">Weekly</option>
            <option value="365">Daily</option>
          </select>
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

export default CompoundInterestSolver;
