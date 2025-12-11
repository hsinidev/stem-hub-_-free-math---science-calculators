// FIX: Implemented the GeometryPage component which was previously a placeholder.
import React, { useEffect } from 'react';

import CubeCalculator from '../components/geometry/CubeCalculator';
import SphereCalculator from '../components/geometry/SphereCalculator';
import CylinderCalculator from '../components/geometry/CylinderCalculator';
import RectangleCalculator from '../components/geometry/RectangleCalculator';
import CircleCalculator from '../components/geometry/CircleCalculator';
import TriangleSolver from '../components/geometry/TriangleSolver';
import PolygonCalculator from '../components/geometry/PolygonCalculator';

const GeometryPage: React.FC = () => {
  useEffect(() => {
    document.title = "Free Geometry Calculators & Solvers | calculator.doodax.com";
  }, []);

  return (
    <div className="py-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Interactive Geometry Calculators
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Calculate area, volume, perimeter, and other properties of 2D and 3D shapes with our free online geometry calculators.
        </p>
      </div>

      <div className="space-y-16">
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">2D Shape Calculators</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            <CircleCalculator />
            <RectangleCalculator />
            <TriangleSolver />
            <PolygonCalculator />
          </div>
        </section>
        
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">3D Shape Calculators</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            <SphereCalculator />
            <CubeCalculator />
            <CylinderCalculator />
          </div>
        </section>
      </div>
    </div>
  );
};

export default GeometryPage;
