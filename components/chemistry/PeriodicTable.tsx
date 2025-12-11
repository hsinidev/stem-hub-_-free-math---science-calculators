import React, { useState, useRef } from 'react';
import { elements, ElementData } from '../../lib/periodic-table-data';

const categoryColors: Record<string, string> = {
  'diatomic nonmetal': 'bg-green-500',
  'noble gas': 'bg-purple-600',
  'alkali metal': 'bg-red-600',
  'alkaline earth metal': 'bg-orange-500',
  'metalloid': 'bg-yellow-500',
  'polyatomic nonmetal': 'bg-green-600',
  'post-transition metal': 'bg-blue-500',
  'transition metal': 'bg-blue-700',
  'lanthanide': 'bg-indigo-500',
  'actinide': 'bg-pink-600',
  'unknown, probably transition metal': 'bg-gray-500',
  'unknown, probably post-transition metal': 'bg-gray-500',
  'unknown, probably metalloid': 'bg-gray-500',
  'unknown, probably noble gas': 'bg-gray-500',
};

// --- MODAL FOR SINGLE ELEMENT ---
const ElementModal: React.FC<{ element: ElementData; onClose: () => void }> = ({ element, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className={`relative bg-gray-900 bg-opacity-90 backdrop-blur-md rounded-2xl shadow-2xl border-2 ${categoryColors[element.category]?.replace('bg-','border-')} w-full max-w-2xl p-6 sm:p-8 transform transition-all text-white`} onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-3xl font-bold">{element.atomicNumber}. {element.name} ({element.symbol})</h3>
                        <p className="text-lg text-gray-400 capitalize">{element.category}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close modal">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
                    <p className="text-gray-300">{element.summary}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-gray-800 p-3 rounded-lg"><strong>Atomic Mass:</strong> {element.atomicMass}</div>
                        <div className="bg-gray-800 p-3 rounded-lg"><strong>Phase:</strong> {element.phase}</div>
                        <div className="bg-gray-800 p-3 rounded-lg"><strong>Density:</strong> {element.density ? `${element.density} g/cm³` : 'N/A'}</div>
                        <div className="bg-gray-800 p-3 rounded-lg"><strong>Discovered by:</strong> {element.discoveredBy || 'N/A'}</div>
                        <div className="bg-gray-800 p-3 rounded-lg"><strong>Melt Point:</strong> {element.melt ? `${element.melt} K` : 'N/A'}</div>
                        <div className="bg-gray-800 p-3 rounded-lg"><strong>Boil Point:</strong> {element.boil ? `${element.boil} K` : 'N/A'}</div>
                        <div className="col-span-2 bg-gray-800 p-3 rounded-lg"><strong>Electron Config:</strong> {element.electronConfiguration}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- MODAL FOR ELEMENT SERIES (LANTHANIDES/ACTINIDES) ---
const SeriesModal: React.FC<{ seriesName: 'lanthanide' | 'actinide', onClose: () => void, onElementClick: (element: ElementData) => void }> = ({ seriesName, onClose, onElementClick }) => {
    const seriesElements = elements.filter(el => el.category === seriesName);
    const title = seriesName.charAt(0).toUpperCase() + seriesName.slice(1) + 's';

    return (
         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className={`relative bg-gray-900 bg-opacity-90 backdrop-blur-md rounded-2xl shadow-2xl border-2 ${categoryColors[seriesName]?.replace('bg-','border-')} w-full max-w-4xl p-6 sm:p-8 transform transition-all text-white`} onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl font-bold">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close modal">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
                <div className="grid grid-cols-5 md:grid-cols-8 gap-2">
                    {seriesElements.map(el => (
                         <div
                            key={el.atomicNumber}
                            className={`aspect-square flex flex-col items-center justify-center p-1 rounded-md cursor-pointer transition-transform transform hover:scale-110 hover:z-10 ${categoryColors[el.category] ?? 'bg-gray-600'}`}
                            onClick={() => onElementClick(el)}
                          >
                            <span className="text-xs font-light text-white text-opacity-80">{el.atomicNumber}</span>
                            <span className="text-lg font-bold text-white">{el.symbol}</span>
                            <span className="text-[0.6rem] text-center text-white truncate w-full">{el.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// --- COLOR LEGEND ---
const Legend: React.FC = () => (
  <div className="p-4 rounded-lg bg-gray-900 bg-opacity-50 border border-gray-700 mt-8">
    <h4 className="text-lg font-bold text-white mb-3 text-center">Element Categories</h4>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-2">
      {Object.entries(categoryColors).map(([category, colorClass]) => (
        <div key={category} className="flex items-center space-x-2">
          <div className={`w-4 h-4 rounded-sm ${colorClass}`}></div>
          <span className="text-gray-300 text-xs capitalize">{category.replace(/unknown, probably /g, '')}</span>
        </div>
      ))}
    </div>
  </div>
);

// --- REUSABLE GRID CONTENT FOR MAIN TABLE & ZOOM ---
const TableGridContent: React.FC<{
    onElementClick: (element: ElementData) => void;
    onSeriesClick: (series: 'lanthanide' | 'actinide') => void;
}> = ({ onElementClick, onSeriesClick }) => {
    const lanthanidePlaceholder = { name: 'Lanthanides', atomicNumber: '57-71', symbol: 'La-Lu', xpos: 3, ypos: 6, category: 'lanthanide' };
    const actinidePlaceholder = { name: 'Actinides', atomicNumber: '89-103', symbol: 'Ac-Lr', xpos: 3, ypos: 7, category: 'actinide' };

    return (
        <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1">
            {elements.map(el => (
                <button
                    key={el.atomicNumber}
                    className={`aspect-square flex flex-col items-center justify-center p-0.5 rounded-md cursor-pointer transition-shadow focus:outline-none focus:ring-2 focus:ring-white focus:z-20 ${categoryColors[el.category] ?? 'bg-gray-600'}`}
                    style={{ gridColumnStart: el.xpos, gridRowStart: el.ypos }}
                    onClick={() => onElementClick(el)}
                >
                    <span className="text-xs font-light text-white text-opacity-80">{el.atomicNumber}</span>
                    <span className="text-lg font-bold text-white leading-tight">{el.symbol}</span>
                    <span className="text-[0.5rem] sm:text-[0.6rem] text-center text-white truncate w-full leading-none">{el.name}</span>
                </button>
            ))}
            {[lanthanidePlaceholder, actinidePlaceholder].map(p => (
                <button
                    key={p.name}
                    onClick={() => onSeriesClick(p.category as 'lanthanide' | 'actinide')}
                    className={`aspect-square flex flex-col items-center justify-center p-1 rounded-md text-white text-center cursor-pointer transition-shadow focus:outline-none focus:ring-2 focus:ring-white focus:z-20 ${categoryColors[p.category]}`}
                    style={{ gridColumnStart: p.xpos, gridRowStart: p.ypos }}
                >
                    <span className="text-xs font-bold">{p.atomicNumber}</span>
                    <span className="text-[0.6rem] leading-tight">{p.symbol}</span>
                </button>
            ))}
        </div>
    );
};


// --- MAIN PERIODIC TABLE COMPONENT ---
const PeriodicTable: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);
  const [selectedSeries, setSelectedSeries] = useState<'lanthanide' | 'actinide' | null>(null);
  
  const [isZooming, setIsZooming] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const tableRef = useRef<HTMLDivElement>(null);

  const handleElementClick = (element: ElementData) => {
    setSelectedElement(element);
  };
  
  const handleSeriesClick = (series: 'lanthanide' | 'actinide') => {
      setSelectedSeries(series);
  };

  const handleElementClickFromSeries = (element: ElementData) => {
    setSelectedSeries(null); // Close series modal
    setSelectedElement(element); // Open element modal
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tableRef.current) {
        const rect = tableRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePosition({ x, y });
    }
  };
  
  const ZOOM_SCALE = 2.5;
  const LOUPE_DIAMETER = 160; // w-40, h-40
  const LOUPE_RADIUS = LOUPE_DIAMETER / 2;
  
  return (
    <div className="w-full">
      <div 
        ref={tableRef}
        className="relative max-w-7xl mx-auto"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        <TableGridContent onElementClick={handleElementClick} onSeriesClick={handleSeriesClick} />

        {/* Zoom Loupe */}
        {isZooming && (
            <div 
                className="absolute pointer-events-none w-40 h-40 rounded-full border-4 border-white bg-gray-900 overflow-hidden shadow-2xl z-30"
                style={{
                    left: mousePosition.x - LOUPE_RADIUS,
                    top: mousePosition.y - LOUPE_RADIUS,
                    display: tableRef.current ? 'block' : 'none'
                }}
            >
                <div 
                    style={{
                        position: 'absolute',
                        left: LOUPE_RADIUS - (mousePosition.x * ZOOM_SCALE),
                        top: LOUPE_RADIUS - (mousePosition.y * ZOOM_SCALE),
                        width: tableRef.current?.clientWidth,
                        height: tableRef.current?.clientHeight,
                        transform: `scale(${ZOOM_SCALE})`,
                        transformOrigin: 'top left',
                    }}
                >
                   <TableGridContent onElementClick={() => {}} onSeriesClick={() => {}} />
                </div>
            </div>
        )}
      </div>
      
      {selectedElement && <ElementModal element={selectedElement} onClose={() => setSelectedElement(null)} />}
      
      {selectedSeries && (
        <SeriesModal 
            seriesName={selectedSeries}
            onClose={() => setSelectedSeries(null)}
            onElementClick={handleElementClickFromSeries}
        />
      )}

      <Legend />
    </div>
  );
};

export default PeriodicTable;