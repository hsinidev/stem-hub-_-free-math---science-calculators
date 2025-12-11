import React, { useEffect } from 'react';

import HumanBodyModel from '../components/biology/HumanBodyModel';
import AnimalCellModel from '../components/biology/AnimalCellModel';
import PlantCellModel from '../components/biology/PlantCellModel';
import BacteriaDatabase from '../components/biology/BacteriaDatabase';
import BiologyGlossaryQuiz from '../components/biology/BiologyGlossaryQuiz';
import PunnettSquareSolver from '../components/biology/PunnettSquareSolver';

const BiologyPage: React.FC = () => {
  useEffect(() => {
    document.title = "Free Biology Tools & Interactive Models | calculator.doodax.com";
  }, []);

  return (
    <div className="py-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Interactive Biology Tools & Models
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Explore the fascinating world of life sciences with our interactive 3D models, genetics solvers, and biological databases.
        </p>
      </div>

      <div className="space-y-16">
        {/* 3D Models Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Interactive 3D Models</h2>
          <div className="grid grid-cols-1 gap-8">
            <HumanBodyModel />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnimalCellModel />
                <PlantCellModel />
            </div>
          </div>
        </section>

        {/* Genetics & Cellular Biology Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Genetics & Cellular Biology</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PunnettSquareSolver />
          </div>
        </section>

        {/* Databases & Resources Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Databases & Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <BacteriaDatabase />
            <BiologyGlossaryQuiz />
          </div>
        </section>
      </div>
    </div>
  );
};

export default BiologyPage;
