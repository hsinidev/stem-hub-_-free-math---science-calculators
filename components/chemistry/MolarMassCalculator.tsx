import React, { useState, useMemo } from 'react';
import { elements } from '../../lib/periodic-table-data';

const MolarMassCalculator: React.FC = () => {
  const [formula, setFormula] = useState('H2O');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const atomicMasses = useMemo(() => {
    const massMap: { [symbol: string]: number } = {};
    elements.forEach(el => {
      if (typeof el.atomicMass === 'number') {
        massMap[el.symbol] = el.atomicMass;
      } else if (typeof el.atomicMass === 'string') {
        const mass = parseFloat(el.atomicMass.replace(/[()]/g, ''));
        if (!isNaN(mass)) {
          massMap[el.symbol] = mass;
        }
      }
    });
    return massMap;
  }, []);

  const calculateMolarMass = (inputFormula: string) => {
    const tokens = inputFormula.match(/([A-Z][a-z]*)(\d*)/g);
    if (!tokens) {
        throw new Error('Could not parse formula. Please use standard notation (e.g., H2O, C6H12O6).');
    }
    if (tokens.join('') !== inputFormula) {
        throw new Error('Invalid characters in formula.');
    }

    let totalMass = 0;
    for (const token of tokens) {
        const parts = token.match(/([A-Z][a-z]?)(\d*)/);
        if (!parts) continue;

        const elementSymbol = parts[1];
        const count = parts[2] ? parseInt(parts[2], 10) : 1;

        if (atomicMasses[elementSymbol]) {
            totalMass += atomicMasses[elementSymbol] * count;
        } else {
            throw new Error(`Element "${elementSymbol}" not found.`);
        }
    }
    
    return totalMass;
  };
  
  const expandFormula = (formulaStr: string): string => {
    let expanded = formulaStr;
    const groupRegex = /\(([^()]+)\)(\d+)/;
    let match;

    // This loop handles one level of parentheses. It will repeatedly find
    // the first available group and expand it. It doesn't support nested parentheses.
    while ((match = groupRegex.exec(expanded)) !== null) {
      const groupContent = match[1];
      const multiplier = parseInt(match[2], 10);

      const expandedGroup = groupContent.replace(/([A-Z][a-z]?)(\d*)/g, (m, element, count) => {
        const newCount = (count ? parseInt(count, 10) : 1) * multiplier;
        return `${element}${newCount > 1 ? newCount : ''}`;
      });
      
      expanded = expanded.replace(match[0], expandedGroup);
    }
    return expanded;
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const cleanedFormula = formula.trim().replace(/\s/g, '');
    if (!cleanedFormula) {
      setError('Please enter a chemical formula.');
      return;
    }

    try {
      const expandedFormula = expandFormula(cleanedFormula);
      const molarMass = calculateMolarMass(expandedFormula);
      setResult(`${molarMass.toFixed(4)} g/mol`);
    } catch (err: any) {
      setError(err.message);
    }
  };
  
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
        <h3 className="text-xl font-bold text-white mb-4">Molar Mass Calculator</h3>
        <p className="text-gray-400 text-sm mb-4">Enter a formula (e.g., H2O, C6H12O6, (NH4)2SO4) to calculate its molar mass.</p>
        <form onSubmit={handleCalculate} className="space-y-4">
            <div>
                <label htmlFor="formula" className="block text-sm font-medium text-gray-300">Chemical Formula</label>
                <input
                    type="text"
                    id="formula"
                    value={formula}
                    onChange={(e) => setFormula(e.target.value)}
                    className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 font-mono focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="e.g., C6H12O6"
                />
            </div>
            <button
                type="submit"
                className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-colors"
            >
                Calculate
            </button>
        </form>
        <div className="mt-6 flex-grow flex items-center justify-center">
            {error ? (
               <p className="text-red-400 text-center">{error}</p>
            ) : result ? (
              <div className="text-center">
                <p className="text-gray-400 text-sm">Molar Mass</p>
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

export default MolarMassCalculator;
