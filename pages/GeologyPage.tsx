import React, { useEffect } from 'react';

import EarthLayersModel from '../components/geology/EarthLayersModel';
import VolcanoMap from '../components/geology/VolcanoMap';
import EarthquakeMap from '../components/geology/EarthquakeMap';
import RockDatabase from '../components/geology/RockDatabase';
import TimeScaleChart from '../components/geology/TimeScaleChart';
import TopoMapViewer from '../components/geology/TopoMapViewer';

const GeologyPage: React.FC = () => {
  useEffect(() => {
    document.title = "Free Geology Tools & Interactive Models | calculator.doodax.com";
  }, []);

  return (
    <div className="py-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Interactive Geology Tools & Models
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Explore Earth's structure, processes, and history with our interactive models, maps, and databases for geology enthusiasts.
        </p>
      </div>

      <div className="space-y-16">
        {/* 3D Models & Maps Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">3D Models & Visualizations</h2>
          <div className="grid grid-cols-1 gap-8">
            <EarthquakeMap />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <EarthLayersModel />
                <VolcanoMap />
            </div>
          </div>
        </section>

        {/* Databases & Resources Section */}
        <section>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Databases & Resources</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <RockDatabase />
            <TimeScaleChart />
          </div>
        </section>
        
        {/* Topographic Maps Section */}
        <section>
            <h2 className="text-3xl font-bold text-white tracking-tight mb-6">Topographic Maps</h2>
            <div className="grid grid-cols-1 gap-8">
                <TopoMapViewer />
            </div>
        </section>

      </div>
    </div>
  );
};

export default GeologyPage;
