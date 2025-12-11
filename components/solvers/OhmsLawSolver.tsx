import React, { useState } from 'react';

const OhmsLawSolver: React.FC = () => {
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const v = parseFloat(voltage);
    const i = parseFloat(current);
    const r = parseFloat(resistance);

    const numProvided = [v, i, r].filter(val => !isNaN(val)).length;

    if (numProvided !== 2) {
      setError('Please provide exactly two values.');
      return;
    }

    if (!isNaN(i) && !isNaN(r)) {
        if (i < 0 || r < 0) { setError('Current and Resistance cannot be negative.'); return; }
        setResult(`Voltage (V) = ${(i * r).toFixed(4)}`);
    } else if (!isNaN(v) && !isNaN(r)) {
        if (r === 0) { setError('Resistance cannot be zero for this calculation.'); return; }
        if (r < 0) { setError('Resistance cannot be negative.'); return; }
        setResult(`Current (I) = ${(v / r).toFixed(4)}`);
    } else if (!isNaN(v) && !isNaN(i)) {
        if (i === 0) { setError('Current cannot be zero for this calculation.'); return; }
        if (i < 0) { setError('Current cannot be negative.'); return; }
        setResult(`Resistance (R) = ${(v / i).toFixed(4)}`);
    } else {
      setError('Invalid input combination.');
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
    <div className="space-y-4">
      <p className="text-gray-300">Enter any two values of Ohm's Law (V = IR) to solve for the third. Leave one field blank.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300">Voltage (V)</label>
          <input type="number" value={voltage} onChange={(e) => setVoltage(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="Volts"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Current (I)</label>
          <input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="Amperes"/>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">Resistance (R)</label>
          <input type="number" value={resistance} onChange={(e) => setResistance(e.target.value)} className="mt-1 w-full bg-gray-700 text-white rounded p-2" placeholder="Ohms"/>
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

export default OhmsLawSolver;
