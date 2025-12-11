import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import MultiplicationPractice from '../../components/games/MultiplicationPractice';

const TimesTablesPage: React.FC = () => {
  useEffect(() => {
    document.title = "Times Tables Trainer | Math Games";
  }, []);

  return (
    <div className="py-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <Link to="/games" className="text-indigo-400 hover:text-indigo-300 font-medium inline-flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to All Games
        </Link>
      </div>
      <MultiplicationPractice />
    </div>
  );
};

export default TimesTablesPage;
