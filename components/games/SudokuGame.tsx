import React from 'react';

const SudokuGame: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-4 sm:p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col items-center justify-center text-center">
      <h3 className="text-2xl font-bold text-white mb-4">Sudoku</h3>
      <p className="text-gray-300 mb-6">A classic logic puzzle. This feature is coming soon!</p>
      <div className="grid grid-cols-9 gap-0.5 bg-gray-600 p-1 rounded-md">
        {[...Array(81)].map((_, i) => (
          <div key={i} className={`w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center text-lg sm:text-2xl font-bold
            ${Math.floor(i / 9) % 3 === 0 ? 'border-t-2 border-indigo-400' : ''}
            ${Math.floor(i / 9) % 3 === 2 ? 'border-b-2 border-indigo-400' : ''}
            ${(i % 9) % 3 === 0 ? 'border-l-2 border-indigo-400' : ''}
            ${(i % 9) % 3 === 2 ? 'border-r-2 border-indigo-400' : ''}
            bg-gray-800 text-gray-500`}>
             ?
          </div>
        ))}
      </div>
    </div>
  );
};

export default SudokuGame;
