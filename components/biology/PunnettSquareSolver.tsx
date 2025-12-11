import React, { useState } from 'react';

const PunnettSquareSolver: React.FC = () => {
  const [parent1, setParent1] = useState('Aa');
  const [parent2, setParent2] = useState('Aa');
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const calculatePunnett = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    if (!/^[A-Za-z]{2}$/.test(parent1) || !/^[A-Za-z]{2}$/.test(parent2)) {
      setError('Genotypes must be two letters (e.g., AA, Aa, aa).');
      return;
    }

    const trait = parent1[0].toUpperCase();
    if (parent1[0].toUpperCase() !== parent2[0].toUpperCase()) {
        setError('Both parents must represent the same trait (e.g., use "A" and "a" for both).');
        return;
    }

    const gametes1 = [parent1[0], parent1[1]];
    const gametes2 = [parent2[0], parent2[1]];

    const grid: string[][] = [];
    const genotypeCounts: Record<string, number> = {};

    for (let i = 0; i < 2; i++) {
      grid[i] = [];
      for (let j = 0; j < 2; j++) {
        const offspringAlleles = [gametes1[j], gametes2[i]].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
        const genotype = offspringAlleles.join('');
        grid[i][j] = genotype;
        genotypeCounts[genotype] = (genotypeCounts[genotype] || 0) + 1;
      }
    }

    const phenotypeCounts = { dominant: 0, recessive: 0 };
    for (const genotype in genotypeCounts) {
      if (genotype.includes(trait)) {
        phenotypeCounts.dominant += genotypeCounts[genotype];
      } else {
        phenotypeCounts.recessive += genotypeCounts[genotype];
      }
    }

    setResults({
      gametes1,
      gametes2,
      grid,
      genotypeCounts,
      phenotypeCounts,
    });
  };

  const clearFields = () => {
    setParent1('Aa');
    setParent2('Aa');
    setResults(null);
    setError(null);
  }

  const formatRatio = (counts: Record<string, number>) => {
    return Object.entries(counts)
      .filter(([, count]) => count > 0)
      .map(([key, count]) => `${count} ${key}`)
      .join(' : ');
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Punnett Square Solver</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow">
        {/* Form Section */}
        <form onSubmit={calculatePunnett} className="space-y-4">
          <p className="text-gray-400 text-sm">Enter two-letter genotypes for a monohybrid cross.</p>
          <div>
            <label htmlFor="parent1" className="block text-sm font-medium text-gray-300">Parent 1 Genotype</label>
            <input
              type="text"
              id="parent1"
              value={parent1}
              onChange={(e) => setParent1(e.target.value)}
              maxLength={2}
              className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 font-mono"
              placeholder="e.g. Aa"
            />
          </div>
          <div>
            <label htmlFor="parent2" className="block text-sm font-medium text-gray-300">Parent 2 Genotype</label>
            <input
              type="text"
              id="parent2"
              value={parent2}
              onChange={(e) => setParent2(e.target.value)}
              maxLength={2}
              className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 font-mono"
              placeholder="e.g. Aa"
            />
          </div>
          <div className="flex space-x-4 pt-2">
            <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">Calculate</button>
            <button type="button" onClick={clearFields} className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700">Clear</button>
          </div>
        </form>

        {/* Results Section */}
        <div className="flex flex-col items-center justify-center">
            {error && <p className="text-red-400 text-center">{error}</p>}
            {results ? (
                <div className="w-full text-center">
                    {/* Punnett Square Grid */}
                    <div className="inline-grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-1 text-white font-mono text-lg">
                        <div className="p-2"></div>
                        <div className="p-2 bg-gray-800 rounded-t-sm">{results.gametes1[0]}</div>
                        <div className="p-2 bg-gray-800 rounded-t-sm">{results.gametes1[1]}</div>
                        <div className="p-2 bg-gray-800 rounded-l-sm">{results.gametes2[0]}</div>
                        <div className="p-4 bg-gray-700">{results.grid[0][0]}</div>
                        <div className="p-4 bg-gray-700">{results.grid[0][1]}</div>
                        <div className="p-2 bg-gray-800 rounded-l-sm">{results.gametes2[1]}</div>
                        <div className="p-4 bg-gray-700">{results.grid[1][0]}</div>
                        <div className="p-4 bg-gray-700">{results.grid[1][1]}</div>
                    </div>
                    {/* Ratios */}
                    <div className="mt-4 space-y-2 text-sm">
                        <div className="p-2 bg-gray-800 rounded-lg">
                            <p className="font-semibold text-gray-300">Genotype Ratio</p>
                            <p className="text-green-400 font-bold">{formatRatio(results.genotypeCounts)}</p>
                        </div>
                        <div className="p-2 bg-gray-800 rounded-lg">
                            <p className="font-semibold text-gray-300">Phenotype Ratio (Complete Dominance)</p>
                             <p className="text-green-400 font-bold">{formatRatio(results.phenotypeCounts)}</p>
                        </div>
                    </div>
                </div>
            ) : !error && (
                <p className="text-gray-500">Results will be shown here.</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default PunnettSquareSolver;
