import React, { useState } from 'react';

const GAS_CONSTANT_L_ATM = 0.08206; // L·atm/(mol·K)

const GasLawCalculator: React.FC = () => {
  const [pressure, setPressure] = useState('');
  const [volume, setVolume] = useState('');
  const [moles, setMoles] = useState('');
  const [temperature, setTemperature] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const P = parseFloat(pressure);
    const V = parseFloat(volume);
    const n = parseFloat(moles);
    const T_C = parseFloat(temperature);
    
    const providedCount = [pressure, volume, moles, temperature].filter(val => val !== '').length;

    if (providedCount !== 3) {
      setError('Please provide exactly three values to calculate the fourth.');
      return;
    }
    
    const T_K = T_C + 273.15; // Convert Celsius to Kelvin

    if (pressure === '') {
      if (isNaN(V) || isNaN(n) || isNaN(T_C)) { setError('Invalid numbers for V, n, or T.'); return; }
      if (V <= 0) { setError('Volume must be positive.'); return; }
      if (T_K <= 0) { setError('Temperature must be above absolute zero (-273.15 °C).'); return; }
      const calculatedP = (n * GAS_CONSTANT_L_ATM * T_K) / V;
      setResult(`Pressure (P) = ${calculatedP.toFixed(4)} atm`);
    } else if (volume === '') {
      if (isNaN(P) || isNaN(n) || isNaN(T_C)) { setError('Invalid numbers for P, n, or T.'); return; }
      if (P <= 0) { setError('Pressure must be positive.'); return; }
      if (T_K <= 0) { setError('Temperature must be above absolute zero (-273.15 °C).'); return; }
      const calculatedV = (n * GAS_CONSTANT_L_ATM * T_K) / P;
      setResult(`Volume (V) = ${calculatedV.toFixed(4)} L`);
    } else if (moles === '') {
      if (isNaN(P) || isNaN(V) || isNaN(T_C)) { setError('Invalid numbers for P, V, or T.'); return; }
      if (P <= 0 || V <= 0) { setError('Pressure and Volume must be positive.'); return; }
      if (T_K <= 0) { setError('Temperature must be above absolute zero (-273.15 °C).'); return; }
      const calculatedN = (P * V) / (GAS_CONSTANT_L_ATM * T_K);
      setResult(`Moles (n) = ${calculatedN.toFixed(4)} mol`);
    } else if (temperature === '') {
      if (isNaN(P) || isNaN(V) || isNaN(n)) { setError('Invalid numbers for P, V, or n.'); return; }
      if (P <= 0 || V <= 0 || n <= 0) { setError('Pressure, Volume, and Moles must be positive.'); return; }
      const calculatedT_K = (P * V) / (n * GAS_CONSTANT_L_ATM);
      if (calculatedT_K <= 0) { setError('Calculation resulted in a temperature at or below absolute zero.'); return; }
      const calculatedT_C = calculatedT_K - 273.15;
      setResult(`Temperature (T) = ${calculatedT_C.toFixed(4)} °C`);
    } else {
      setError('Leave one field blank to calculate its value.');
    }
  };
  
  const clearFields = () => {
    setPressure('');
    setVolume('');
    setMoles('');
    setTemperature('');
    setResult(null);
    setError(null);
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Ideal Gas Law Calculator (PV=nRT)</h3>
      <p className="text-gray-400 text-sm mb-4">Enter any three values to solve for the fourth. R = {GAS_CONSTANT_L_ATM} L·atm/mol·K.</p>
      <form onSubmit={handleCalculate} className="space-y-4">
        <div>
          <label htmlFor="pressure" className="block text-sm font-medium text-gray-300">Pressure (P) in atm</label>
          <input type="number" step="any" id="pressure" value={pressure} onChange={(e) => setPressure(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" placeholder="e.g., 1" />
        </div>
        <div>
          <label htmlFor="volume" className="block text-sm font-medium text-gray-300">Volume (V) in Liters</label>
          <input type="number" step="any" id="volume" value={volume} onChange={(e) => setVolume(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" placeholder="e.g., 22.4" />
        </div>
        <div>
          <label htmlFor="moles" className="block text-sm font-medium text-gray-300">Moles (n)</label>
          <input type="number" step="any" id="moles" value={moles} onChange={(e) => setMoles(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" placeholder="e.g., 1" />
        </div>
        <div>
          <label htmlFor="temperature" className="block text-sm font-medium text-gray-300">Temperature (T) in Celsius</label>
          <input type="number" step="any" id="temperature" value={temperature} onChange={(e) => setTemperature(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" placeholder="e.g., 0" />
        </div>
        <div className="flex space-x-4 pt-2">
            <button type="submit" className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Calculate</button>
            <button type="button" onClick={clearFields} className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700">Clear</button>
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

export default GasLawCalculator;
