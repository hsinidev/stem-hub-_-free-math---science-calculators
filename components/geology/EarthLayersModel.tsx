import React from 'react';

const EarthLayersModel: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Interactive Model of Earth's Layers</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden flex flex-col">
        <iframe
          title="earth_core"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/44c547c28fbf46f4ab430bf1398f5fdb/embed"
          className="w-full h-full"
          style={{minHeight: '500px'}}
        >
        </iframe>
        <p className="text-xs text-gray-500 text-center mt-2 p-2">
            Model: <a href="https://sketchfab.com/3d-models/earth-core-44c547c28fbf46f4ab430bf1398f5fdb" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">earth_core</a> by <a href="https://sketchfab.com/shooogp" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">shooogp</a> on Sketchfab.
        </p>
      </div>
    </div>
  );
};

export default EarthLayersModel;