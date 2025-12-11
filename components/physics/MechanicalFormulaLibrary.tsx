import React, { useState } from 'react';
import FormulaSolverModal from '../calculators/FormulaSolverModal';

// Solvers for mechanics formulas
import VelocitySolver from '../solvers/VelocitySolver';
import AccelerationSolver from '../solvers/AccelerationSolver';
import ForceSolver from '../solvers/ForceSolver';
import KineticEnergySolver from '../solvers/KineticEnergySolver';
import DensitySolver from '../solvers/DensitySolver';

interface Formula {
  name: string;
  formula: string;
  solver: React.ComponentType;
}

interface FormulaCategory {
  category: string;
  formulas: Formula[];
}

const mechanicalFormulaData: FormulaCategory[] = [
  {
    category: 'Kinematics',
    formulas: [
      { name: 'Velocity', formula: 'v = d/t', solver: VelocitySolver },
      { name: 'Acceleration', formula: 'a = (v_f - v_i) / t', solver: AccelerationSolver },
    ],
  },
  {
    category: 'Dynamics',
    formulas: [
      { name: "Force (Newton's 2nd Law)", formula: 'F = ma', solver: ForceSolver },
      { name: 'Density', formula: 'ρ = m/V', solver: DensitySolver },
    ],
  },
  {
    category: 'Energy',
    formulas: [
      { name: 'Kinetic Energy', formula: 'KE = ½mv²', solver: KineticEnergySolver },
    ],
  },
];

const MechanicalFormulaLibrary: React.FC = () => {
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
        {mechanicalFormulaData.map((group) => (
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

export default MechanicalFormulaLibrary;
