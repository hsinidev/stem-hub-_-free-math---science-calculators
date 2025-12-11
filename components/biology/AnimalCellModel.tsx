import React from 'react';

const AnimalCellModel: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">3D Eukaryotic Cell Model</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden">
        <iframe
          title="Eukaryotic Cell"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/b7d84e5f2d5e411fbb195ab2742f2256/embed"
          className="w-full h-full"
          style={{minHeight: '400px'}}
        >
        </iframe>
      </div>
    </div>
  );
};

export default AnimalCellModel;