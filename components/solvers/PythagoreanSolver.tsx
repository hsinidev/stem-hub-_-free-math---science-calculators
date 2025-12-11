import React, { useState } from 'react';

const PythagoreanSolver: React.FC = () => {
  const [sideA, setSideA] = useState('');
  const [sideB, setSideB] = useState('');
  const [sideC, setSideC] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const a = parseFloat(sideA);
    const b = parseFloat(sideB);
    const c = parseFloat(sideC);

    const numProvided = [a, b, c].filter(val => !isNaN(val) && val > 0).length;

    if (numProvided !== 2) {
      setError('Please provide exactly two positive side lengths.');
      return;
    }

    if (!isNaN(a) && a > 0 && !isNaN(b) && b > 0) {
      const cResult = Math.sqrt(a * a + b * b);
      setResult(`Side c = ${cResult.toFixed(4)}`);
    } else if (!isNaN(a) && a > 0 && !isNaN(c) && c > 0) {
      if (c <= a) {
        setError('Hypotenuse (c) must be greater than side a.');
        return;
      }
      const bResult = Math.sqrt(c * c - a * a);
      setResult(`Side b = ${bResult.toFixed(4)}`);
    } else if (!isNaN(b) && b > 0 && !isNaN(c) && c > 0) {
      if (c <= b) {
        setError('Hypotenuse (c) must be greater than side b.');
        return;
      }
      const aResult = Math.sqrt(c * c - b * b);
      setResult(`Side a = ${aResult.toFixed(4)}`);
    } else {
      setError('Invalid input combination. Please provide two positive values.');
    }
  };

  const clearFields = () => {
    setSideA('');
    setSideB('');
    setSideC('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter any two side lengths of a right triangle (a, b, or c) to find the third. Leave the field for the unknown side blank.</p>
      
      {/* Input Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sideA" className="block text-sm font-medium text-gray-300">Side a</label>
          <input
            type="number"
            id="sideA"
            value={sideA}
            onChange={(e) => setSideA(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 3"
          />
        </div>
        <div>
          <label htmlFor="sideB" className="block text-sm font-medium text-gray-300">Side b</label>
          <input
            type="number"
            id="sideB"
            value={sideB}
            onChange={(e) => setSideB(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 4"
          />
        </div>
        <div>
          <label htmlFor="sideC" className="block text-sm font-medium text-gray-300">Hypotenuse c</label>
          <input
            type="number"
            id="sideC"
            value={sideC}
            onChange={(e) => setSideC(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Leave blank to solve"
          />
        </div>
      </div>
      
      {/* Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={handleCalculate}
          className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-colors"
        >
          Calculate
        </button>
        <button
          onClick={clearFields}
          className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-900 transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Result/Error Display */}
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

export default PythagoreanSolver;
