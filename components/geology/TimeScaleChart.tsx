import React from 'react';

// Data structure
interface TimeScaleEvent {
  name: string;
  timeRange: string;
  description: string;
  bgColor: string; // Tailwind bg color class for the dot/card
  textColor: string; // Tailwind text color class
}

// Data array
const TIME_SCALE_DATA: TimeScaleEvent[] = [
  {
    name: 'Cenozoic Era',
    timeRange: '66 million years ago to present',
    description: "The 'Age of Mammals'. Humans evolve. Ice ages occur.",
    bgColor: 'bg-yellow-400',
    textColor: 'text-yellow-900',
  },
  {
    name: 'Mesozoic Era',
    timeRange: '252 to 66 million years ago',
    description: "The 'Age of Reptiles'. Dinosaurs dominate. Appearance of flowering plants and birds.",
    bgColor: 'bg-green-400',
    textColor: 'text-green-900',
  },
  {
    name: 'Paleozoic Era',
    timeRange: '541 to 252 million years ago',
    description: 'The Cambrian explosion leads to a huge diversity of life. First land plants, insects, amphibians, and reptiles.',
    bgColor: 'bg-blue-400',
    textColor: 'text-blue-900',
  },
  {
    name: 'Proterozoic Eon',
    timeRange: '2.5 billion to 541 million years ago',
    description: 'Oxygen accumulates in the atmosphere. First complex single-celled life (eukaryotes) and multicellular life appear.',
    bgColor: 'bg-purple-400',
    textColor: 'text-purple-900',
  },
  {
    name: 'Archean Eon',
    timeRange: '4 to 2.5 billion years ago',
    description: 'First life appears (prokaryotes). Continents begin to form. Atmosphere is methane, ammonia, and other gases.',
    bgColor: 'bg-orange-400',
    textColor: 'text-orange-900',
  },
  {
    name: 'Hadean Eon',
    timeRange: '4.6 to 4 billion years ago',
    description: 'Formation of the Earth. Molten surface cools to form crust. Atmosphere forms, but is very toxic. Oceans form.',
    bgColor: 'bg-red-500',
    textColor: 'text-red-900',
  },
];

const TimeScaleChart: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-6 text-center">Geologic Time Scale</h3>
      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 h-full w-0.5 bg-gray-600"></div>

        <div className="space-y-8">
          {TIME_SCALE_DATA.map((event) => (
            <div key={event.name} className="relative">
              {/* Dot on the timeline */}
              <div className={`absolute -left-1.5 top-1 w-4 h-4 rounded-full ${event.bgColor} border-2 border-gray-900`}></div>
              
              <div className={`p-4 rounded-lg ml-4 ${event.bgColor} ${event.textColor}`}>
                <h4 className="font-bold">{event.name}</h4>
                <p className="text-sm font-medium">{event.timeRange}</p>
                <p className="text-sm mt-1">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimeScaleChart;