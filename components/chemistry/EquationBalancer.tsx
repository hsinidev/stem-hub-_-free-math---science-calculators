import React, { useState } from 'react';

// --- Type Definitions ---
type ElementMap = Map<string, number>;

// --- Helper Functions for GCD and LCM ---
const gcd = (a: number, b: number): number => {
  return b === 0 ? a : gcd(b, a % b);
};

const lcm = (a: number, b: number): number => {
  return Math.abs(a * b) / gcd(a, b);
};

const EquationBalancer: React.FC = () => {
  const [equationStr, setEquationStr] = useState('Fe(OH)3 + H2SO4 -> Fe2(SO4)3 + H2O');
  const [balancedEquation, setBalancedEquation] = useState<React.ReactNode | null>(null);
  const [error, setError] = useState<string | null>(null);

  // --- Core Parsing Logic ---
  const parseMolecule = (molecule: string): ElementMap => {
    const elementMap: ElementMap = new Map();
    
    // Handle parentheses first, e.g., Ca(OH)2
    const groupRegex = /\(([^()]+)\)(\d+)/g;
    let formula = molecule;
    let groupMatch;
    while ((groupMatch = groupRegex.exec(molecule)) !== null) {
      const groupContent = groupMatch[1];
      const multiplier = parseInt(groupMatch[2], 10);
      const groupElements = parseMolecule(groupContent);
      for (const [element, count] of groupElements.entries()) {
        elementMap.set(element, (elementMap.get(element) || 0) + count * multiplier);
      }
      formula = formula.replace(groupMatch[0], '');
    }

    // Handle remaining elements
    const elementRegex = /([A-Z][a-z]?)(\d*)/g;
    let elementMatch;
    while ((elementMatch = elementRegex.exec(formula)) !== null) {
      const element = elementMatch[1];
      const count = elementMatch[2] ? parseInt(elementMatch[2], 10) : 1;
      elementMap.set(element, (elementMap.get(element) || 0) + count);
    }
    
    // Final check for unparsed characters
    const parsedString = Array.from(elementMap.entries()).reduce((acc, [el, count]) => acc + el + (count > 1 ? count : ''), '');
    if (parsedString.length < formula.replace(/\d/g,'').length) { // A rough check
        throw new Error(`Invalid characters in molecule: ${molecule}`);
    }

    return elementMap;
  };

  // --- Core Balancing Algorithm ---
  const balance = (unbalancedStr: string) => {
    const parts = unbalancedStr.replace(/\s/g, '').split(/->|=/);
    if (parts.length !== 2) {
      throw new Error("Invalid equation format. Use '->' or '=' to separate reactants and products.");
    }

    const reactants = parts[0].split('+').filter(s => s);
    const products = parts[1].split('+').filter(s => s);

    if (reactants.length === 0 || products.length === 0) {
      throw new Error("Equation must have both reactants and products.");
    }

    const allMolecules = [...reactants, ...products];
    const parsedMolecules = allMolecules.map(parseMolecule);
    const allElements = [...new Set(parsedMolecules.flatMap(m => [...m.keys()]))];

    // Build the matrix
    const numCols = allMolecules.length;
    const numRows = allElements.length;
    const matrix = Array(numRows).fill(0).map(() => Array(numCols).fill(0));

    allElements.forEach((element, i) => {
      parsedMolecules.forEach((moleculeMap, j) => {
        const count = moleculeMap.get(element) || 0;
        if (j < reactants.length) { // Reactant
          matrix[i][j] = count;
        } else { // Product
          matrix[i][j] = -count;
        }
      });
    });

    // Gaussian elimination
    let lead = 0;
    for (let r = 0; r < numRows && lead < numCols; r++) {
      let i = r;
      while (matrix[i][lead] === 0) {
        i++;
        if (i === numRows) {
          i = r;
          lead++;
          if (lead === numCols) return; // All done
        }
      }
      [matrix[i], matrix[r]] = [matrix[r], matrix[i]];
      const val = matrix[r][lead];
      for (let j = 0; j < numCols; j++) {
        matrix[r][j] /= val;
      }
      for (let i = 0; i < numRows; i++) {
        if (i !== r) {
          const val = matrix[i][lead];
          for (let j = 0; j < numCols; j++) {
            matrix[i][j] -= val * matrix[r][j];
          }
        }
      }
      lead++;
    }

    // Solve for coefficients (assuming last column is the free variable)
    const solution = Array(numCols).fill(0);
    solution[numCols - 1] = 1;
    for (let i = numCols - 2; i >= 0; i--) {
      let sum = 0;
      for (let j = i + 1; j < numCols; j++) {
        sum += matrix[i][j] * solution[j];
      }
      solution[i] = -sum;
    }

    // Convert to smallest integers
    const fractions = solution.map(s => {
      const precision = 1e9;
      const num = Math.round(s * precision);
      const den = precision;
      const common = gcd(num, den);
      return { num: num / common, den: den / common };
    });

    let commonMultiple = 1;
    fractions.forEach(f => {
      commonMultiple = lcm(commonMultiple, f.den);
    });

    let coefficients = fractions.map(f => f.num * (commonMultiple / f.den));
    
    const commonDivisor = coefficients.reduce((a, b) => gcd(a, b));
    coefficients = coefficients.map(c => c / commonDivisor);
    
    // Check if already balanced
    if (coefficients.every(c => c === 1)) {
        setBalancedEquation(<p className="text-lg text-yellow-400">Equation is already balanced.</p>);
        return;
    }
    
    // Format output
    const formatMolecule = (molecule: string) => {
      return molecule.split('').map((char, i) =>
        !isNaN(parseInt(char)) ? <sub key={i}>{char}</sub> : char
      );
    };

    const reactantNodes = reactants.map((mol, i) => (
      <React.Fragment key={`r-${i}`}>
        {i > 0 && ' + '}
        {coefficients[i] > 1 && `${coefficients[i]}`}
        {formatMolecule(mol)}
      </React.Fragment>
    ));

    const productNodes = products.map((mol, i) => (
      <React.Fragment key={`p-${i}`}>
        {i > 0 && ' + '}
        {coefficients[i + reactants.length] > 1 && `${coefficients[i + reactants.length]}`}
        {formatMolecule(mol)}
      </React.Fragment>
    ));

    setBalancedEquation(<>{reactantNodes} &rarr; {productNodes}</>);
  };

  const handleBalanceClick = () => {
    setError(null);
    setBalancedEquation(null);
    try {
      balance(equationStr);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Chemical Equation Balancer</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="equation" className="block text-sm font-medium text-gray-300 mb-1">
            Enter Unbalanced Equation
          </label>
          <input
            type="text"
            id="equation"
            value={equationStr}
            onChange={(e) => setEquationStr(e.target.value)}
            className="w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 font-mono text-lg focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g., H2 + O2 -> H2O"
          />
        </div>
        <button
          onClick={handleBalanceClick}
          className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Balance Equation
        </button>
      </div>

      <div className="mt-6 flex-grow flex items-center justify-center bg-gray-800 rounded-lg p-4 min-h-[80px]">
        {error && <p className="text-red-400 text-center font-medium">{error}</p>}
        {balancedEquation && (
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-1">Balanced Equation</p>
            <code className="text-xl md:text-2xl font-bold text-green-400 break-all">{balancedEquation}</code>
          </div>
        )}
      </div>
    </div>
  );
};

export default EquationBalancer;
