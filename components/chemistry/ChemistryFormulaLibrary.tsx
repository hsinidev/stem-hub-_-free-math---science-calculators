import React, { useState, useMemo } from 'react';

interface Formula {
  id: string;
  name: string;
  category: 'Gas Laws' | 'Thermodynamics' | 'Acids & Bases' | 'Stoichiometry';
  formula: string;
}

const formulaData: Formula[] = [
  // Gas Laws
  { id: 'ideal-gas-law', name: 'Ideal Gas Law', category: 'Gas Laws', formula: 'PV = nRT' },
  { id: 'boyles-law', name: "Boyle's Law", category: 'Gas Laws', formula: 'P₁V₁ = P₂V₂' },
  { id: 'charles-law', name: "Charles's Law", category: 'Gas Laws', formula: 'V₁/T₁ = V₂/T₂' },
  { id: 'gay-lussac-law', name: "Gay-Lussac's Law", category: 'Gas Laws', formula: 'P₁/T₁ = P₂/T₂' },
  { id: 'combined-gas-law', name: 'Combined Gas Law', category: 'Gas Laws', formula: '(P₁V₁)/T₁ = (P₂V₂)/T₂' },

  // Thermodynamics
  { id: 'gibbs-free-energy', name: 'Gibbs Free Energy', category: 'Thermodynamics', formula: 'ΔG = ΔH - TΔS' },
  { id: 'enthalpy-change', name: 'Enthalpy Change', category: 'Thermodynamics', formula: 'ΔH = H_products - H_reactants' },
  { id: 'entropy-change', name: 'Entropy Change', category: 'Thermodynamics', formula: 'ΔS = S_final - S_initial' },
  { id: 'first-law-thermo', name: 'First Law of Thermodynamics', category: 'Thermodynamics', formula: 'ΔU = q + w' },
  { id: 'heat-capacity', name: 'Specific Heat Capacity', category: 'Thermodynamics', formula: 'q = mcΔT' },

  // Acids & Bases
  { id: 'ph-formula', name: 'pH Formula', category: 'Acids & Bases', formula: 'pH = -log[H⁺]' },
  { id: 'poh-formula', name: 'pOH Formula', category: 'Acids & Bases', formula: 'pOH = -log[OH⁻]' },
  { id: 'ph-poh-relation', name: 'pH and pOH Relation', category: 'Acids & Bases', formula: 'pH + pOH = 14' },
  { id: 'ka-formula', name: 'Acid Dissociation (Ka)', category: 'Acids & Bases', formula: 'Kₐ = [H⁺][A⁻] / [HA]' },
  { id: 'kb-formula', name: 'Base Dissociation (Kb)', category: 'Acids & Bases', formula: 'Kₑ = [BH⁺][OH⁻] / [B]' },

  // Stoichiometry
  { id: 'molarity', name: 'Molarity', category: 'Stoichiometry', formula: 'M = moles of solute / Liters of solution' },
  { id: 'percent-yield', name: 'Percent Yield', category: 'Stoichiometry', formula: '(Actual / Theoretical) * 100%' },
  { id: 'moles-mass', name: 'Moles from Mass', category: 'Stoichiometry', formula: 'moles = mass / molar mass' },
  { id: 'avogadros-number', name: "Avogadro's Number", category: 'Stoichiometry', formula: '6.022 x 10²³ particles/mol' },
  { id: 'density-formula', name: 'Density', category: 'Stoichiometry', formula: 'D = m/V' },
];

const ChemistryFormulaLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Gas Laws', 'Thermodynamics', 'Acids & Bases', 'Stoichiometry'];

  const filteredFormulas = useMemo(() => {
    return formulaData.filter(formula => {
      const matchesCategory = selectedCategory === 'All' || formula.category === selectedCategory;
      const matchesSearch = formula.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-4">Chemistry Formula Library</h3>
      
      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search for a formula..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        <div className="flex-grow flex items-center justify-center space-x-2 overflow-x-auto">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Formula Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[400px] overflow-y-auto pr-2">
        {filteredFormulas.length > 0 ? (
          filteredFormulas.map(formula => (
            <div key={formula.id} className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <p className="text-white font-semibold">{formula.name}</p>
              <p className="text-indigo-400 text-sm font-mono mt-1 break-words">{formula.formula}</p>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-gray-400">
            <p>No formulas found for your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChemistryFormulaLibrary;