import React, { useState } from 'react';

const RuleOf72Solver: React.FC = () => {
  const [rate, setRate] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const r = parseFloat(rate);
    if (isNaN(r) || r <= 0) {
      setError('Please enter a valid positive interest rate.');
      return;
    }

    const years = 72 / r;
    setResult(`Approx. ${years.toFixed(2)} years to double`);
  };

  const clearFields = () => {
    setRate('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Estimate the number of years it takes for an investment to double in value.</p>
      
      <div>
        <label className="block text-sm font-medium text-gray-300">Annual Interest Rate (%)</label>
        <input
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
          placeholder="e.g., 6"
        />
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

export default RuleOf72Solver;
