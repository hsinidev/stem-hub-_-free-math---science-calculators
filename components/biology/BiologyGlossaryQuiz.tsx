import React, { useState, useMemo } from 'react';

interface GlossaryTerm {
  term: string;
  definition: string;
}

const biologyTerms: GlossaryTerm[] = [
  { term: 'Cell', definition: 'The basic structural, functional, and biological unit of all known organisms.' },
  { term: 'DNA', definition: 'Deoxyribonucleic acid, a molecule that carries the genetic instructions for the development, functioning, growth and reproduction of all known organisms and many viruses.' },
  { term: 'Photosynthesis', definition: 'A process used by plants and other organisms to convert light energy into chemical energy, through a cellular process that creates oxygen and glucose.' },
  { term: 'Mitochondria', definition: 'An organelle found in large numbers in most cells, in which the biochemical processes of respiration and energy production occur. Often called the "powerhouse" of the cell.' },
  { term: 'Evolution', definition: 'The change in the heritable characteristics of biological populations over successive generations.' },
  { term: 'Homeostasis', definition: 'The state of steady internal, physical, and chemical conditions maintained by living systems.' },
  { term: 'Enzyme', definition: 'A substance that acts as a catalyst in living organisms, regulating the rate at which chemical reactions proceed without itself being altered in the process.' },
  { term: 'Meiosis', definition: 'A special type of cell division of germ cells in sexually-reproducing organisms used to produce the gametes, such as sperm or egg cells.' },
  { term: 'Mitosis', definition: 'A part of the cell cycle in which replicated chromosomes are separated into two new nuclei.' },
  { term: 'Gene', definition: 'A distinct sequence of nucleotides forming part of a chromosome, the order of which determines the order of monomers in a polypeptide or nucleic acid molecule which a cell (or virus) may synthesize.' },
];

const BiologyGlossaryQuiz: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = useMemo(() => {
    if (!searchTerm) {
      return biologyTerms;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return biologyTerms.filter(
      t => t.term.toLowerCase().includes(lowercasedTerm) || t.definition.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm]);

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Biology Glossary</h3>
      <input
        type="text"
        placeholder="Search terms (e.g., DNA)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 mb-4 focus:ring-indigo-500 focus:border-indigo-500"
      />
      <div className="flex-grow overflow-y-auto max-h-96 pr-2 space-y-4" style={{ minHeight: '300px' }}>
        {filteredTerms.length > 0 ? (
          filteredTerms.map(item => (
            <div key={item.term} className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="text-lg font-semibold text-indigo-400">{item.term}</h4>
              <p className="text-gray-300 mt-1 text-sm">{item.definition}</p>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <p>No terms found.</p>
          </div>
        )}
      </div>
       <div className="mt-4 text-center">
        <p className="text-gray-400 text-sm">Interactive quizzes coming soon!</p>
      </div>
    </div>
  );
};

export default BiologyGlossaryQuiz;
