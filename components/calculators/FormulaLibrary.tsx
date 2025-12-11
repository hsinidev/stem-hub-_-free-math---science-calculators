import React, { useState } from 'react';
import FormulaSolverModal from './FormulaSolverModal';

// Import all the solver components
import PythagoreanSolver from '../solvers/PythagoreanSolver';
import QuadraticSolver from '../solvers/QuadraticSolver';
import CircleAreaSolver from '../solvers/CircleAreaSolver';
import CircumferenceSolver from '../solvers/CircumferenceSolver';
import TriangleAreaSolver from '../solvers/TriangleAreaSolver';
import DistanceFormulaSolver from '../solvers/DistanceFormulaSolver';
import SlopeSolver from '../solvers/SlopeSolver';
import OhmsLawSolver from '../solvers/OhmsLawSolver';
import DensitySolver from '../solvers/DensitySolver';
import AccelerationSolver from '../solvers/AccelerationSolver';
import SimpleInterestSolver from '../solvers/SimpleInterestSolver';
import CompoundInterestSolver from '../solvers/CompoundInterestSolver';
import RuleOf72Solver from '../solvers/RuleOf72Solver';
import VelocitySolver from '../solvers/VelocitySolver';
import RectangleAreaSolver from '../solvers/RectangleAreaSolver';
import CylinderVolumeSolver from '../solvers/CylinderVolumeSolver';
import KineticEnergySolver from '../solvers/KineticEnergySolver';
import ForceSolver from '../solvers/ForceSolver';
import FutureValueSolver from '../solvers/FutureValueSolver';

interface Formula {
  name: string;
  formula: string;
  solver: React.ComponentType;
}

interface FormulaCategory {
  category: string;
  formulas: Formula[];
}

const formulaData: FormulaCategory[] = [
  {
    category: 'Geometry',
    formulas: [
      { name: 'Pythagorean Theorem', formula: 'a² + b² = c²', solver: PythagoreanSolver },
      { name: 'Area of a Circle', formula: 'A = πr²', solver: CircleAreaSolver },
      { name: 'Circumference of a Circle', formula: 'C = 2πr', solver: CircumferenceSolver },
      { name: 'Area of a Triangle', formula: 'A = ½bh', solver: TriangleAreaSolver },
      { name: 'Area of a Rectangle', formula: 'A = lw', solver: RectangleAreaSolver },
      { name: 'Volume of a Cylinder', formula: 'V = πr²h', solver: CylinderVolumeSolver },
    ],
  },
  {
    category: 'Algebra',
    formulas: [
      { name: 'Quadratic Formula', formula: 'x = [-b ± √(b²-4ac)] / 2a', solver: QuadraticSolver },
      { name: 'Distance Formula', formula: 'd = √((x₂-x₁)² + (y₂-y₁)²)', solver: DistanceFormulaSolver },
      { name: 'Slope Formula', formula: 'm = (y₂ - y₁) / (x₂ - x₁)', solver: SlopeSolver },
    ],
  },
  {
    category: 'Physics',
    formulas: [
      { name: "Ohm's Law", formula: 'V = IR', solver: OhmsLawSolver },
      { name: 'Density Formula', formula: 'ρ = m/V', solver: DensitySolver },
      { name: 'Velocity', formula: 'v = d/t', solver: VelocitySolver },
      { name: 'Acceleration', formula: 'a = (v_f - v_i) / t', solver: AccelerationSolver },
      { name: "Force (Newton's 2nd)", formula: 'F = ma', solver: ForceSolver },
      { name: 'Kinetic Energy', formula: 'KE = ½mv²', solver: KineticEnergySolver },
    ],
  },
  {
    category: 'Finance',
    formulas: [
      { name: 'Simple Interest', formula: 'I = Prt', solver: SimpleInterestSolver },
      { name: 'Compound Interest', formula: 'A = P(1 + r/n)^(nt)', solver: CompoundInterestSolver },
      { name: 'Rule of 72', formula: 'Years ≈ 72 / Rate', solver: RuleOf72Solver },
      { name: 'Future Value', formula: 'FV = PV(1 + r)^t', solver: FutureValueSolver },
    ],
  },
];

const FormulaLibrary: React.FC = () => {
  const [selectedFormula, setSelectedFormula] = useState<Formula | null>(null);

  const openModal = (formula: Formula) => {
    setSelectedFormula(formula);
  };

  const closeModal = () => {
    setSelectedFormula(null);
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {formulaData.map((group) => (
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

export default FormulaLibrary;