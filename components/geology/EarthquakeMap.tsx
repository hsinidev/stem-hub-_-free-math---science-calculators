import React from 'react';

const EarthquakeMap: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-2xl font-bold text-white mb-4">Earthquake Visualization: Tōhoku 2011</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden flex flex-col">
        <iframe
          title="Tōhoku earthquake - 2011"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/bf7bac2c40d7417c8af31b1cce8a8a47/embed"
          className="w-full h-full"
          style={{minHeight: '500px'}}
        >
        </iframe>
         <p className="text-xs text-gray-500 text-center mt-2 p-2">
            Model: <a href="https://sketchfab.com/3d-models/tohoku-earthquake-2011-bf7bac2c40d7417c8af31b1cce8a8a47" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">Tōhoku earthquake - 2011</a> by <a href="https://sketchfab.com/norgeotloic" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">Loïc Norgeot</a> on Sketchfab.
        </p>
      </div>
    </div>
  );
};

export default EarthquakeMap;