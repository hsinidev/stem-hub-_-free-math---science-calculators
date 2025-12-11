import React, { useState } from 'react';

const QuadraticSolver: React.FC = () => {
  const [coeffA, setCoeffA] = useState('');
  const [coeffB, setCoeffB] = useState('');
  const [coeffC, setCoeffC] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    const a = parseFloat(coeffA);
    const b = parseFloat(coeffB);
    const c = parseFloat(coeffC);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      setError('Please enter valid numbers for a, b, and c.');
      return;
    }

    if (a === 0) {
      setError('Coefficient "a" cannot be zero for a quadratic equation.');
      return;
    }

    const discriminant = b * b - 4 * a * c;

    if (discriminant > 0) {
      const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
      const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
      setResult(`Two real roots: x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`);
    } else if (discriminant === 0) {
      const x = -b / (2 * a);
      setResult(`One real root: x = ${x.toFixed(4)}`);
    } else {
      const realPart = (-b / (2 * a)).toFixed(4);
      const imaginaryPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(4);
      setResult(`Two complex roots: x₁ = ${realPart} + ${imaginaryPart}i, x₂ = ${realPart} - ${imaginaryPart}i`);
    }
  };
  
  const clearFields = () => {
      setCoeffA('');
      setCoeffB('');
      setCoeffC('');
      setResult(null);
      setError('');
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-300">Enter the coefficients for the quadratic equation ax² + bx + c = 0.</p>
      
      {/* Input Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="coeffA" className="block text-sm font-medium text-gray-300">Coefficient a</label>
          <input
            type="number"
            id="coeffA"
            value={coeffA}
            onChange={(e) => setCoeffA(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 1"
          />
        </div>
        <div>
          <label htmlFor="coeffB" className="block text-sm font-medium text-gray-300">Coefficient b</label>
          <input
            type="number"
            id="coeffB"
            value={coeffB}
            onChange={(e) => setCoeffB(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., -3"
          />
        </div>
        <div>
          <label htmlFor="coeffC" className="block text-sm font-medium text-gray-300">Coefficient c</label>
          <input
            type="number"
            id="coeffC"
            value={coeffC}
            onChange={(e) => setCoeffC(e.target.value)}
            className="mt-1 w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., 2"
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

export default QuadraticSolver;
