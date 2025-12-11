import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const games = [
  { title: "Mental Math Challenge", description: "Test your calculation speed against the clock.", link: "/games/mental-math" },
  { title: "Times Tables Trainer", description: "Master your multiplication tables with targeted practice.", link: "/games/times-tables" },
  { title: "Number Sequence Puzzle", description: "Find the missing number in the sequence. A test of logic!", link: "/games/number-sequence" },
  { title: "Equation Solver", description: "Solve for 'x' in our simple algebra challenge.", link: "/games/equation-solver" },
  { title: "Fraction Fighter", description: "Practice fraction addition and subtraction.", link: "/games/fraction-fighter" },
  { title: "Decimal Dash", description: "A quiz on rounding and comparing decimal numbers.", link: "/games/decimal-dash" },
  { title: "Prime Number Picker", description: "Identify the prime numbers in a given range.", link: "/games/prime-picker" },
  { title: "Greater Than/Less Than", description: "Compare numbers, fractions, and decimals.", link: "/games/comparison-game" },
  { title: "Measurement Conversion", description: "Convert between common units of measurement.", link: "/games/conversion-quiz" },
  { title: "Order of Operations", description: "Solve complex problems using PEMDAS.", link: "/games/pemdas-quiz" },
];

const GamesPage: React.FC = () => {
  useEffect(() => {
    document.title = "Free Math Games & Quizzes | calculator.doodax.com";
  }, []);

  return (
    <div className="py-10">
      <div className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Top 10 Math Games & Quizzes
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-gray-300">
          Make learning math fun! Play our free math games and quizzes to test your skills in arithmetic, algebra, and geometry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {games.map((game) => (
          <div key={game.link} className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 flex flex-col text-center items-center hover:shadow-indigo-500/30 hover:border-indigo-500 transition-all duration-300">
            <h2 className="text-2xl font-bold text-indigo-400 mb-3">{game.title}</h2>
            <p className="text-gray-400 flex-grow mb-6">{game.description}</p>
            <Link to={game.link} className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
              Play Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamesPage;
