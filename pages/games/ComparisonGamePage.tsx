import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ComparisonGamePage: React.FC = () => {
  useEffect(() => {
    document.title = "Greater Than/Less Than | Math Games";
  }, []);

  return (
    <div className="py-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <Link to="/games" className="text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to All Games
        </Link>
      </div>
      <div className="bg-gray-900 bg-opacity-50 p-10 rounded-2xl shadow-lg backdrop-blur-sm border border-gray-700 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Greater Than/Less Than</h1>
        <p className="text-lg text-gray-300 mb-8">This game is under construction. Check back soon!</p>
        <p className="text-5xl font-bold text-indigo-400">🚧</p>
      </div>
    </div>
  );
};

export default ComparisonGamePage;
