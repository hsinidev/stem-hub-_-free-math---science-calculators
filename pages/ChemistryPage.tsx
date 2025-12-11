import React, { useEffect } from 'react';

import PeriodicTable from '../components/chemistry/PeriodicTable';
import MolarMassCalculator from '../components/chemistry/MolarMassCalculator';
import EquationBalancer from '../components/chemistry/EquationBalancer';
import GasLawCalculator from '../components/chemistry/GasLawCalculator';
import ChemistryFormulaLibrary from '../components/chemistry/ChemistryFormulaLibrary';
import ChemistryQuiz from '../components/chemistry/ChemistryQuiz';

const ChemistryPage: React.FC = () => {
  useEffect(() => {
    document.title = "Free Chemistry Calculators & Tools | calculator.doodax.com";
  }, []);

  return (
    <div className="py-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Interactive Chemistry Calculators & Tools
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Explore the world of chemistry with our free tools, including a periodic table, molar mass calculator, and resources for gas laws and stoichiometry.
        </p>
      </div>

      <div className="space-y-16">
        {/* Periodic Table Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Interactive Periodic Table</h2>
          <PeriodicTable />
        </section>

        {/* Core Calculators Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Core Chemistry Calculators</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            <MolarMassCalculator />
            <GasLawCalculator />
            <EquationBalancer />
          </div>
        </section>

        {/* Resources Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Chemistry Resources</h2>
          <div className="space-y-8">
             <ChemistryFormulaLibrary />
             <ChemistryQuiz />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ChemistryPage;
