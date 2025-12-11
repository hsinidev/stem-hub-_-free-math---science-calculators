import React, { useState, useMemo } from 'react';

interface KinematicVars {
  s?: number; // displacement
  u?: number; // initial velocity
  v?: number; // final velocity
  a?: number; // acceleration
  t?: number; // time
}

const KinematicsSolver: React.FC = () => {
  const [vars, setVars] = useState({ s: '', u: '', v: '', a: '', t: '' });
  const [results, setResults] = useState<KinematicVars | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setVars(prev => ({ ...prev, [name]: value }));
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    const providedVars: KinematicVars = {};
    const unknownKeys: (keyof KinematicVars)[] = [];

    (Object.keys(vars) as Array<keyof KinematicVars>).forEach(key => {
      if (vars[key] !== '') {
        providedVars[key] = parseFloat(vars[key]);
      } else {
        unknownKeys.push(key);
      }
    });
    
    const providedCount = Object.keys(providedVars).length;

    if (providedCount !== 3) {
      setError('Please provide exactly three values to solve for the other two.');
      return;
    }
    
    if(Object.values(providedVars).some(isNaN)) {
        setError('Please ensure all provided values are valid numbers.');
        return;
    }

    let { s, u, v, a, t } = providedVars;

    // Iteratively solve for the missing variables
    for (let i = 0; i < 3; i++) { // Loop a few times to solve chained dependencies
      if (s === undefined && u !== undefined && t !== undefined && a !== undefined) s = u * t + 0.5 * a * t * t;
      if (s === undefined && v !== undefined && t !== undefined && a !== undefined) s = v * t - 0.5 * a * t * t;
      if (s === undefined && u !== undefined && v !== undefined && t !== undefined) s = ((u + v) / 2) * t;
      if (s === undefined && u !== undefined && v !== undefined && a !== undefined && a !== 0) s = (v * v - u * u) / (2 * a);

      if (u === undefined && v !== undefined && a !== undefined && t !== undefined) u = v - a * t;
      if (u === undefined && s !== undefined && t !== undefined && t !== 0 && a !== undefined) u = (s - 0.5 * a * t * t) / t;
      if (u === undefined && s !== undefined && v !== undefined && t !== undefined && t !== 0) u = (2 * s) / t - v;
      if (u === undefined && v !== undefined && a !== undefined && s !== undefined) {
        const uSq = v * v - 2 * a * s;
        if (uSq >= 0) u = Math.sqrt(uSq);
      }
      
      if (v === undefined && u !== undefined && a !== undefined && t !== undefined) v = u + a * t;
      if (v === undefined && s !== undefined && u !== undefined && t !== undefined && t !== 0) v = (2 * s) / t - u;
      if (v === undefined && u !== undefined && a !== undefined && s !== undefined) {
        const vSq = u * u + 2 * a * s;
        if (vSq >= 0) v = Math.sqrt(vSq);
      }
      
      if (a === undefined && v !== undefined && u !== undefined && t !== undefined && t !== 0) a = (v - u) / t;
      if (a === undefined && s !== undefined && u !== undefined && t !== undefined && t !== 0) a = (2 * (s - u * t)) / (t * t);
      if (a === undefined && v !== undefined && u !== undefined && s !== undefined && s !== 0) a = (v * v - u * u) / (2 * s);
      
      if (t === undefined && v !== undefined && u !== undefined && a !== undefined && a !== 0) t = (v - u) / a;
      if (t === undefined && s !== undefined && u !== undefined && v !== undefined && (u+v) !== 0) t = (2 * s) / (u + v);
    }
    
    const finalResults: KinematicVars = { s, u, v, a, t };
    const calculatedResults: KinematicVars = {};

    let allSolved = true;
    unknownKeys.forEach(key => {
        if(finalResults[key] !== undefined) {
            calculatedResults[key] = finalResults[key];
        } else {
            allSolved = false;
        }
    });

    if (allSolved) {
      setResults(calculatedResults);
    } else {
      setError("The provided values are insufficient or result in an impossible physical scenario (e.g., division by zero, square root of a negative).");
    }
  };
  
  const clearFields = () => {
    setVars({ s: '', u: '', v: '', a: '', t: '' });
    setResults(null);
    setError(null);
  };

  const labels: Record<keyof typeof vars, string> = {
    s: 'Displacement (s)',
    u: 'Initial Velocity (u)',
    v: 'Final Velocity (v)',
    a: 'Acceleration (a)',
    t: 'Time (t)',
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-2">Kinematics Solver (Motion)</h3>
      <p className="text-gray-400 text-sm mb-4">Enter any three of the five variables to solve for the others.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        <form onSubmit={handleCalculate} className="space-y-3">
          {(Object.keys(vars) as (keyof typeof vars)[]).map(key => (
            <div key={key}>
              <label htmlFor={key} className="block text-sm font-medium text-gray-300">{labels[key]}</label>
              <input
                type="number"
                id={key}
                name={key}
                value={vars[key]}
                onChange={handleInputChange}
                className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Leave blank to solve"
              />
            </div>
          ))}
          <div className="flex space-x-4 pt-2">
            <button type="submit" className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Calculate</button>
            <button type="button" onClick={clearFields} className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700">Clear</button>
          </div>
        </form>

        <div className="mt-4 md:mt-0 flex items-center justify-center">
          {error ? (
             <p className="text-red-400 text-center p-4 bg-red-900/20 rounded-lg">{error}</p>
          ) : results ? (
            <div className="text-center space-y-4 w-full">
              <p className="text-gray-400 font-bold">Calculated Results</p>
              {Object.entries(results).map(([key, value]) => (
                <div key={key} className="p-3 bg-gray-800 rounded-lg">
                  <p className="text-sm text-gray-300">{labels[key as keyof typeof vars]}</p>
                  <p className="text-xl font-bold text-green-400">{(value as number).toFixed(4)}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 text-center p-4">
              <p>Results will be displayed here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KinematicsSolver;