import React from 'react';

const VolcanoMap: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Volcano Cross-Section Model</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden flex flex-col">
        <iframe
          title="Semeru Volcano (Cross-section)"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/e5a77dc57da44613a6155820e1970940/embed"
          className="w-full h-full"
          style={{minHeight: '500px'}}
        >
        </iframe>
        <p className="text-xs text-gray-500 text-center mt-2 p-2">
            Model: <a href="https://sketchfab.com/3d-models/semeru-volcano-cross-section-e5a77dc57da44613a6155820e1970940" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">Semeru Volcano (Cross-section)</a> by <a href="https://sketchfab.com/syahrizal" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">Syah Rizal</a> on Sketchfab.
        </p>
      </div>
    </div>
  );
};

export default VolcanoMap;