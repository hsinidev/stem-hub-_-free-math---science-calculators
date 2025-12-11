// FIX: Implemented the TriangleSolver component which was previously a placeholder.
import React, { useState } from 'react';

const TriangleSolver: React.FC = () => {
  const [sideA, setSideA] = useState('');
  const [sideB, setSideB] = useState('');
  const [sideC, setSideC] = useState('');
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    const a = parseFloat(sideA);
    const b = parseFloat(sideB);
    const c = parseFloat(sideC);

    if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      setError('Please enter valid positive lengths for all three sides.');
      return;
    }

    // Triangle inequality theorem
    if (a + b <= c || a + c <= b || b + c <= a) {
      setError('These side lengths do not form a valid triangle.');
      return;
    }

    const perimeter = a + b + c;
    const s = perimeter / 2; // semi-perimeter
    const area = Math.sqrt(s * (s - a) * (s - b) * (s - c)); // Heron's formula

    // Law of Cosines to find angles
    const angleA = Math.acos((b * b + c * c - a * a) / (2 * b * c)) * (180 / Math.PI);
    const angleB = Math.acos((a * a + c * c - b * b) / (2 * a * c)) * (180 / Math.PI);
    const angleC = 180 - angleA - angleB;

    setResults({
      perimeter,
      area,
      angleA,
      angleB,
      angleC,
    });
  };
  
  const clearFields = () => {
    setSideA('');
    setSideB('');
    setSideC('');
    setResults(null);
    setError(null);
  }

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Triangle Solver (SSS)</h3>
      <p className="text-gray-400 text-sm mb-4">Enter three side lengths to calculate area, perimeter, and angles.</p>
      <form onSubmit={handleCalculate} className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label htmlFor="sideA" className="block text-sm font-medium text-gray-300">Side A</label>
            <input type="number" id="sideA" value={sideA} onChange={(e) => setSideA(e.target.value)} className="mt-1 w-full bg-gray-800 rounded-md p-2" />
          </div>
          <div>
            <label htmlFor="sideB" className="block text-sm font-medium text-gray-300">Side B</label>
            <input type="number" id="sideB" value={sideB} onChange={(e) => setSideB(e.target.value)} className="mt-1 w-full bg-gray-800 rounded-md p-2" />
          </div>
          <div>
            <label htmlFor="sideC" className="block text-sm font-medium text-gray-300">Side C</label>
            <input type="number" id="sideC" value={sideC} onChange={(e) => setSideC(e.target.value)} className="mt-1 w-full bg-gray-800 rounded-md p-2" />
          </div>
        </div>
        <div className="flex space-x-4 pt-2">
          <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Calculate</button>
          <button type="button" onClick={clearFields} className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700">Clear</button>
        </div>
      </form>
      <div className="mt-6 flex-grow flex items-center justify-center">
        {error && <p className="text-red-400 text-center">{error}</p>}
        {results && (
          <div className="w-full space-y-2 text-center">
            <div className="p-2 bg-gray-800 rounded-lg"><p className="text-gray-400 text-sm">Area</p><p className="font-bold text-green-400">{results.area.toFixed(4)}</p></div>
            <div className="p-2 bg-gray-800 rounded-lg"><p className="text-gray-400 text-sm">Perimeter</p><p className="font-bold text-green-400">{results.perimeter.toFixed(4)}</p></div>
            <div className="p-2 bg-gray-800 rounded-lg"><p className="text-gray-400 text-sm">Angles (A, B, C)</p><p className="font-bold text-green-400">{`${results.angleA.toFixed(2)}°, ${results.angleB.toFixed(2)}°, ${results.angleC.toFixed(2)}°`}</p></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TriangleSolver;
