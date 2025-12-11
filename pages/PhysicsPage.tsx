import React, { useEffect } from 'react';

import KinematicsSolver from '../components/physics/KinematicsSolver';
import OhmsLawCalculator from '../components/physics/OhmsLawCalculator';
import ProjectileMotionSimulator from '../components/physics/ProjectileMotionSimulator';
import SHMCalculator from '../components/physics/SHMCalculator';
import MechanicalFormulaLibrary from '../components/physics/MechanicalFormulaLibrary';
import ElectricalFormulaLibrary from '../components/physics/ElectricalFormulaLibrary';

const PhysicsPage: React.FC = () => {
  useEffect(() => {
    document.title = "Free Physics Calculators & Solvers | calculator.doodax.com";
  }, []);

  return (
    <div className="py-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Interactive Physics Calculators & Tools
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Solve complex physics problems with our free interactive calculators for mechanics, electricity, and motion. Explore formulas and simulate projectile trajectories.
        </p>
      </div>

      <div className="space-y-16">
        {/* Mechanics & Motion Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Mechanics & Motion</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <KinematicsSolver />
            <ProjectileMotionSimulator />
          </div>
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-white tracking-tight mb-4">Mechanical Formula Solvers</h3>
            <MechanicalFormulaLibrary />
          </div>
        </section>

        {/* Waves & Oscillations Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Waves & Oscillations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SHMCalculator />
          </div>
        </section>

        {/* Electricity & Magnetism Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Electricity & Magnetism</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <OhmsLawCalculator />
          </div>
           <div className="mt-8">
            <h3 className="text-2xl font-bold text-white tracking-tight mb-4">Electrical Formula Solvers</h3>
            <ElectricalFormulaLibrary />
          </div>
        </section>
      </div>
    </div>
  );
};

export default PhysicsPage;
