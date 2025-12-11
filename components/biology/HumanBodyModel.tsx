import React from 'react';

const HumanBodyModel: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col col-span-1 md:col-span-2 lg:col-span-3">
      <h3 className="text-2xl font-bold text-white mb-4">Interactive Human Body Model</h3>
      <div className="flex-grow aspect-w-16 aspect-h-9 bg-gray-800 rounded-lg overflow-hidden">
        <iframe
          title="Colourcoded head muscle chart"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; fullscreen; xr-spatial-tracking"
          src="https://sketchfab.com/models/8c1bcc3685cd40b3bd6b42e0445522a5/embed"
          className="w-full h-full"
          style={{minHeight: '500px'}}
        >
        </iframe>
      </div>
    </div>
  );
};

export default HumanBodyModel;
