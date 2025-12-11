import React, { useState, useMemo } from 'react';

// Data structure
interface Bacteria {
  id: string;
  name: string;
  shape: 'Rod-shaped' | 'Spherical' | 'Spiral' | 'Comma-shaped';
  commonName: string | null;
  description: string;
}

// Data array
const BACTERIA_DATA: Bacteria[] = [
  { id: 'ecoli', name: 'Escherichia coli', shape: 'Rod-shaped', commonName: 'E. coli', description: 'A common bacterium found in the lower intestine of warm-blooded organisms.' },
  { id: 'staph', name: 'Staphylococcus aureus', shape: 'Spherical', commonName: 'Staph', description: 'Frequently found in the respiratory tract and on the skin; can cause infections.' },
  { id: 'strep', name: 'Streptococcus pyogenes', shape: 'Spherical', commonName: 'Strep Throat', description: 'Causes streptococcal pharyngitis (strep throat) and other infections.' },
  { id: 'salmonella', name: 'Salmonella enterica', shape: 'Rod-shaped', commonName: 'Salmonella', description: 'A common cause of foodborne illness (salmonellosis).' },
  { id: 'h_pylori', name: 'Helicobacter pylori', shape: 'Spiral', commonName: 'H. pylori', description: 'Associated with stomach ulcers and gastritis.' },
  { id: 'lacto', name: 'Lactobacillus acidophilus', shape: 'Rod-shaped', commonName: 'Probiotic', description: 'A probiotic bacterium found in yogurt and the human gut, aids in digestion.' },
  { id: 'myco_tb', name: 'Mycobacterium tuberculosis', shape: 'Rod-shaped', commonName: 'TB', description: 'The causative agent of tuberculosis.' },
  { id: 'cholerae', name: 'Vibrio cholerae', shape: 'Comma-shaped', commonName: null, description: 'Causes cholera, a severe diarrheal disease.' },
  { id: 'clostridium_b', name: 'Clostridium botulinum', shape: 'Rod-shaped', commonName: null, description: 'Produces botulinum toxin, the cause of botulism, but also used in Botox.' },
  { id: 'bacillus_a', name: 'Bacillus anthracis', shape: 'Rod-shaped', commonName: 'Anthrax', description: 'The etiologic agent of anthrax.' },
  { id: 'neisseria_g', name: 'Neisseria gonorrhoeae', shape: 'Spherical', commonName: 'Gonococcus', description: 'The causative agent of the sexually transmitted infection gonorrhea.' },
  { id: 'treponema_p', name: 'Treponema pallidum', shape: 'Spiral', commonName: null, description: 'The bacterium that causes syphilis.' },
  { id: 'borrelia_b', name: 'Borrelia burgdorferi', shape: 'Spiral', commonName: null, description: 'Transmitted by ticks and causes Lyme disease.' },
  { id: 'chlamydia_t', name: 'Chlamydia trachomatis', shape: 'Spherical', commonName: 'Chlamydia', description: 'A common cause of sexually transmitted infections.' },
  { id: 'pseudomonas_a', name: 'Pseudomonas aeruginosa', shape: 'Rod-shaped', commonName: null, description: 'An opportunistic pathogen that can cause disease in plants and animals.' },
  { id: 'listeria_m', name: 'Listeria monocytogenes', shape: 'Rod-shaped', commonName: null, description: 'Causes the infection listeriosis, often from contaminated food.' }
];

const BacteriaDatabase: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBacteria = useMemo(() => {
    if (!searchTerm) {
      return BACTERIA_DATA;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return BACTERIA_DATA.filter(b =>
      b.name.toLowerCase().includes(lowercasedTerm) ||
      (b.commonName && b.commonName.toLowerCase().includes(lowercasedTerm))
    );
  }, [searchTerm]);

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Bacteria Information Database</h3>
      <input
        type="text"
        placeholder="Search by name (e.g., E. coli)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 mb-4 focus:ring-indigo-500 focus:border-indigo-500"
      />
      <div className="flex-grow overflow-y-auto max-h-96 pr-2 space-y-4" style={{minHeight: '300px'}}>
        {filteredBacteria.length > 0 ? (
          filteredBacteria.map(bacteria => (
            <div key={bacteria.id} className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <div className="flex justify-between items-start">
                  <h4 className="text-lg font-semibold text-indigo-400">{bacteria.name}</h4>
                  <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full whitespace-nowrap">{bacteria.shape}</span>
              </div>
              {bacteria.commonName && <p className="text-sm text-gray-400 italic">({bacteria.commonName})</p>}
              <p className="text-gray-300 mt-2 text-sm">{bacteria.description}</p>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>No bacteria found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BacteriaDatabase;
