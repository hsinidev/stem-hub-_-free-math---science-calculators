import React, { useState } from 'react';
import FormulaSolverModal from '../calculators/FormulaSolverModal';

// Solvers for electrical formulas
import OhmsLawSolver from '../solvers/OhmsLawSolver';
import ComingSoonSolver from '../solvers/ComingSoonSolver'; // Placeholder for future solvers

interface Formula {
  name: string;
  formula: string;
  solver: React.ComponentType;
}

interface FormulaCategory {
  category: string;
  formulas: Formula[];
}

const electricalFormulaData: FormulaCategory[] = [
  {
    category: 'Basic Circuits',
    formulas: [
      { name: "Ohm's Law", formula: 'V = IR', solver: OhmsLawSolver },
      { name: 'Power Law', formula: 'P = VI', solver: ComingSoonSolver },
      { name: 'Resistors in Series', formula: 'R_eq = R₁ + R₂ + ...', solver: ComingSoonSolver },
      { name: 'Resistors in Parallel', formula: '1/R_eq = 1/R₁ + 1/R₂ + ...', solver: ComingSoonSolver },
    ],
  },
  {
    category: 'Capacitance & Inductance',
    formulas: [
      { name: 'Capacitance', formula: 'C = Q/V', solver: ComingSoonSolver },
      { name: 'Capacitors in Series', formula: '1/C_eq = 1/C₁ + 1/C₂ + ...', solver: ComingSoonSolver },
      { name: 'Capacitors in Parallel', formula: 'C_eq = C₁ + C₂ + ...', solver: ComingSoonSolver },
    ],
  },
  {
    category: 'Electromagnetism',
    formulas: [
        { name: "Coulomb's Law", formula: 'F = k * |q₁q₂| / r²', solver: ComingSoonSolver },
    ],
  },
];

const ElectricalFormulaLibrary: React.FC = () => {
  const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null);

  const openModal = (formula: Formula) => {
    setSelectedFormula(formula);
  };

  const closeModal = () => {
    setSelectedFormula(null);
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {electricalFormulaData.map((group) => (
          <div key={group.category}>
            <h4 className="text-lg font-semibold text-indigo-400 mb-3">{group.category}</h4>
            <div className="space-y-2">
              {group.formulas.map((formula) => (
                <button
                  key={formula.name}
                  onClick={() => openModal(formula)}
                  className="w-full text-left p-3 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <p className="text-white font-medium">{formula.name}</p>
                  <p className="text-gray-400 text-sm font-mono">{formula.formula}</p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedFormula && (
        <FormulaSolverModal
          isOpen={!!selectedFormula}
          onClose={closeModal}
          title={selectedFormula.name}
          formula={selectedFormula.formula}
        >
          <selectedFormula.solver />
        </FormulaSolverModal>
      )}
    </div>
  );
};

export default ElectricalFormulaLibrary;
