import React from 'react';
import { Link } from 'react-router-dom';

const ChemistryQuiz: React.FC = () => {
  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 text-center flex flex-col items-center justify-center h-full">
      <h3 className="text-2xl font-bold text-white mb-3">Interactive Chemistry Quizzes</h3>
      <p className="text-gray-400 mb-6 max-w-md mx-auto">
        Test your knowledge across a variety of topics, from the periodic table to organic chemistry, with our fun and challenging quizzes.
      </p>
      <Link
        to="/chemistry-quiz"
        className="inline-block bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-colors duration-300"
      >
        Launch Quizzes
      </Link>
    </div>
  );
};

export default ChemistryQuiz;