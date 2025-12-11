import React, { useState, useMemo } from 'react';

// Data structure
interface Rock {
  id: string;
  name: string;
  type: 'Igneous' | 'Sedimentary' | 'Metamorphic';
  description: string;
}

// Data array
const ROCK_DATA: Rock[] = [
  { id: 'granite', name: 'Granite', type: 'Igneous', description: 'A coarse-grained, intrusive igneous rock composed primarily of quartz, feldspar, and mica.' },
  { id: 'basalt', name: 'Basalt', type: 'Igneous', description: 'A dark-colored, fine-grained, extrusive igneous rock composed mainly of plagioclase and pyroxene minerals.' },
  { id: 'limestone', name: 'Limestone', type: 'Sedimentary', description: 'A sedimentary rock composed primarily of calcium carbonate (CaCO₃), often formed from the shells of marine organisms.' },
  { id: 'sandstone', name: 'Sandstone', type: 'Sedimentary', description: 'A clastic sedimentary rock composed mainly of sand-sized mineral particles or rock fragments.' },
  { id: 'marble', name: 'Marble', type: 'Metamorphic', description: 'A non-foliated metamorphic rock composed of recrystallized carbonate minerals, most commonly calcite or dolomite. Typically formed from limestone.' },
  { id: 'slate', name: 'Slate', type: 'Metamorphic', description: 'A fine-grained, foliated metamorphic rock created by the alteration of shale or mudstone by low-grade regional metamorphism.' },
  { id: 'obsidian', name: 'Obsidian', type: 'Igneous', description: 'A naturally occurring volcanic glass formed as an extrusive igneous rock. It is produced when felsic lava extruded from a volcano cools rapidly with minimal crystal growth.' },
  { id: 'shale', name: 'Shale', type: 'Sedimentary', description: 'A fine-grained, clastic sedimentary rock composed of mud that is a mix of flakes of clay minerals and tiny fragments of other minerals.' },
  { id: 'gneiss', name: 'Gneiss', type: 'Metamorphic', description: 'A high-grade metamorphic rock, meaning that it has been subjected to higher temperatures and pressures than schist. It is formed by the metamorphosis of granite, or sedimentary rock.' },
];

const RockDatabase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRocks = useMemo(() => {
    if (!searchTerm) {
      return ROCK_DATA;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return ROCK_DATA.filter(r =>
      r.name.toLowerCase().includes(lowercasedTerm) ||
      r.type.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm]);

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Rock Information Database</h3>
      <input
        type="text"
        placeholder="Search by name or type (e.g., Granite, Igneous)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 mb-4 focus:ring-indigo-500 focus:border-indigo-500"
      />
      <div className="flex-grow overflow-y-auto max-h-96 pr-2 space-y-4" style={{minHeight: '300px'}}>
        {filteredRocks.length > 0 ? (
          filteredRocks.map(rock => (
            <div key={rock.id} className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <div className="flex justify-between items-start">
                  <h4 className="text-lg font-semibold text-indigo-400">{rock.name}</h4>
                  <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full whitespace-nowrap">{rock.type}</span>
              </div>
              <p className="text-gray-300 mt-2 text-sm">{rock.description}</p>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>No rocks found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RockDatabase;
