import React, { useState } from 'react';

const SHMCalculator: React.FC = () => {
  const [period, setPeriod] = useState('');
  const [frequency, setFrequency] = useState('');
  const [angularFrequency, setAngularFrequency] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');
  
  const handleCalculate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');
    setResult(null);

    const T = parseFloat(period);
    const f = parseFloat(frequency);
    const omega = parseFloat(angularFrequency);
    
    const numProvided = [period, frequency, angularFrequency].filter(val => val !== '').length;

    if (numProvided !== 1) {
      setError('Please provide exactly one value (Period, Frequency, or Angular Frequency).');
      return;
    }

    let calculatedPeriod, calculatedFrequency, calculatedAngularFrequency;

    if (period !== '') {
      if (isNaN(T) || T <= 0) { setError('Period must be a positive number.'); return; }
      calculatedPeriod = T;
      calculatedFrequency = 1 / T;
      calculatedAngularFrequency = 2 * Math.PI * calculatedFrequency;
    } else if (frequency !== '') {
      if (isNaN(f) || f <= 0) { setError('Frequency must be a positive number.'); return; }
      calculatedFrequency = f;
      calculatedPeriod = 1 / f;
      calculatedAngularFrequency = 2 * Math.PI * f;
    } else if (angularFrequency !== '') {
      if (isNaN(omega) || omega <= 0) { setError('Angular Frequency must be a positive number.'); return; }
      calculatedAngularFrequency = omega;
      calculatedFrequency = omega / (2 * Math.PI);
      calculatedPeriod = 1 / calculatedFrequency;
    } else {
       setError('Invalid input.');
       return;
    }

    setResult(`Period (T) = ${calculatedPeriod.toFixed(4)} s | Frequency (f) = ${calculatedFrequency.toFixed(4)} Hz | Angular Frequency (ω) = ${calculatedAngularFrequency.toFixed(4)} rad/s`);
  };

  const clearFields = () => {
    setPeriod('');
    setFrequency('');
    setAngularFrequency('');
    setResult(null);
    setError('');
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Simple Harmonic Motion (SHM) Calculator</h3>
      <p className="text-gray-400 text-sm mb-4">Enter one value to calculate the others (T = 1/f, ω = 2πf).</p>
      
      <form onSubmit={handleCalculate} className="space-y-4">
        <div>
          <label htmlFor="period" className="block text-sm font-medium text-gray-300">Period (T) in seconds</label>
          <input
            type="number"
            id="period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 2"
          />
        </div>
        <div>
          <label htmlFor="frequency" className="block text-sm font-medium text-gray-300">Frequency (f) in Hertz</label>
          <input
            type="number"
            id="frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 0.5"
          />
        </div>
        <div>
          <label htmlFor="angularFrequency" className="block text-sm font-medium text-gray-300">Angular Frequency (ω) in rad/s</label>
          <input
            type="number"
            id="angularFrequency"
            value={angularFrequency}
            onChange={(e) => setAngularFrequency(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 3.1416"
          />
        </div>
        
        <div className="flex space-x-4 pt-2">
          <button
            type="submit"
            className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Calculate
          </button>
          <button
            type="button"
            onClick={clearFields}
            className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700"
          >
            Clear
          </button>
        </div>
      </form>

      <div className="mt-6 flex-grow flex items-center justify-center">
        {error ? (
           <p className="text-red-400 text-center">{error}</p>
        ) : result ? (
          <div className="text-center">
            <p className="text-gray-400 text-sm">Results</p>
            <p className="text-lg font-bold text-green-400 break-words">{result}</p>
          </div>
        ) : (
          <div className="text-gray-500 text-center">
            <p>Result will be shown here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SHMCalculator;
