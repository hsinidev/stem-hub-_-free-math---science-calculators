import React, { useState } from 'react';

const OhmsLawCalculator: React.FC = () => {
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');
    setResult(null);

    const v = parseFloat(voltage);
    const i = parseFloat(current);
    const r = parseFloat(resistance);

    const numProvided = [voltage, current, resistance].filter(val => val !== '').length;

    if (numProvided !== 2) {
      setError('Please provide exactly two values to calculate the third.');
      return;
    }

    if (voltage === '') { // Calculate voltage
      if (isNaN(i) || isNaN(r)) { setError('Please enter valid numbers for Current and Resistance.'); return; }
      if (r < 0) { setError('Resistance must be a non-negative number.'); return; }
      setResult(`Voltage (V) = ${(i * r).toFixed(4)} V`);
    } else if (current === '') { // Calculate current
      if (isNaN(v) || isNaN(r)) { setError('Please enter valid numbers for Voltage and Resistance.'); return; }
      if (r <= 0) { setError('Resistance must be a positive number for this calculation.'); return; }
      setResult(`Current (I) = ${(v / r).toFixed(4)} A`);
    } else if (resistance === '') { // Calculate resistance
      if (isNaN(v) || isNaN(i)) { setError('Please enter valid numbers for Voltage and Current.'); return; }
      if (i === 0) { setError('Current cannot be zero for this calculation.'); return; }
      const resistanceResult = v / i;
      if (resistanceResult < 0) { setError('Calculated resistance is negative, which is physically impossible. Please check your inputs.'); return; }
      setResult(`Resistance (R) = ${resistanceResult.toFixed(4)} Ω`);
    } else {
      setError('Invalid input combination. Leave one field blank to calculate it.');
    }
  };

  const clearFields = () => {
    setVoltage('');
    setCurrent('');
    setResistance('');
    setResult(null);
    setError('');
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Ohm's Law Calculator (V = IR)</h3>
      <p className="text-gray-400 text-sm mb-4">Enter any two values to solve for the third. Leave the field for the unknown value blank.</p>
      
      <form onSubmit={handleCalculate} className="space-y-4">
        <div>
          <label htmlFor="voltage" className="block text-sm font-medium text-gray-300">Voltage (V)</label>
          <input
            type="number"
            id="voltage"
            value={voltage}
            onChange={(e) => setVoltage(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 12"
          />
        </div>
        <div>
          <label htmlFor="current" className="block text-sm font-medium text-gray-300">Current (I)</label>
          <input
            type="number"
            id="current"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 0.5"
          />
        </div>
        <div>
          <label htmlFor="resistance" className="block text-sm font-medium text-gray-300">Resistance (R)</label>
          <input
            type="number"
            id="resistance"
            value={resistance}
            onChange={(e) => setResistance(e.target.value)}
            className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 24"
          />
        </div>
        
        <div className="flex space-x-4 pt-2">
          <button
            type="submit"
            className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-colors"
          >
            Calculate
          </button>
          <button
            type="button"
            onClick={clearFields}
            className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-900 transition-colors"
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
            <p className="text-gray-400 text-sm">Result</p>
            <p className="text-2xl font-bold text-green-400">{result}</p>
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

export default OhmsLawCalculator;
