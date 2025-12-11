import React from 'react';

const TopoMapViewer: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-2xl font-bold text-white mb-4">3D Topographic Map Visualization</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden flex flex-col">
        <iframe
          title="John Jarvie Historical Ranch (3D Topo)"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/f0f8976053004e3c9bdd8abf3592957e/embed"
          className="w-full h-full"
          style={{minHeight: '500px'}}
        >
        </iframe>
         <p className="text-xs text-gray-500 text-center mt-2 p-2">
            Model: <a href="https://sketchfab.com/3d-models/john-jarvie-historical-ranch-3d-topo-f0f8976053004e3c9bdd8abf3592957e" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">John Jarvie Historical Ranch (3D Topo)</a> by <a href="https://sketchfab.com/edgonzaleztennant" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">Edward González-Tennant</a> on Sketchfab.
        </p>
      </div>
    </div>
  );
};

export default TopoMapViewer;