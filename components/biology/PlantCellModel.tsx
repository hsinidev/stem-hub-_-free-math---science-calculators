import React from 'react';

const PlantCellModel: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">3D Plant Cell Model</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden">
        <iframe
          title="Plant Cell"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/06c34533b4f441569bfa207aff7c8a19/embed"
          className="w-full h-full"
          style={{minHeight: '400px'}}
        >
        </iframe>
      </div>
    </div>
  );
};

export default PlantCellModel;