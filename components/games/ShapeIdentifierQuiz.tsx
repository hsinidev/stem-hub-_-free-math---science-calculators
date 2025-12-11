import React, { useState } from 'react';

interface ShapeQuestion {
  question: string;
  options: string[];
  answer: string;
}

const questions: ShapeQuestion[] = [
  { question: 'I have 3 sides and 3 angles. What am I?', options: ['Square', 'Triangle', 'Circle', 'Pentagon'], answer: 'Triangle' },
  { question: 'I have 4 equal sides and 4 right angles. What am I?', options: ['Rectangle', 'Rhombus', 'Square', 'Trapezoid'], answer: 'Square' },
  { question: 'I have no sides and no corners. What am I?', options: ['Oval', 'Triangle', 'Hexagon', 'Circle'], answer: 'Circle' },
  { question: 'I have 5 sides. What am I?', options: ['Hexagon', 'Pentagon', 'Octagon', 'Heptagon'], answer: 'Pentagon' },
  { question: 'I have 8 sides. What am I?', options: ['Pentagon', 'Hexagon', 'Heptagon', 'Octagon'], answer: 'Octagon' },
  { question: 'I am a quadrilateral with two pairs of parallel sides. What am I?', options: ['Trapezoid', 'Kite', 'Parallelogram', 'Triangle'], answer: 'Parallelogram' },
];

const ShapeIdentifierQuiz: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswer = (option: string) => {
    if (isAnswered) return;
    
    if (option === currentQuestion.answer) {
      setFeedback('Correct!');
      setScore(s => s + 1);
    } else {
      setFeedback(`Incorrect. The answer was ${currentQuestion.answer}.`);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    setIsAnswered(false);
    setFeedback(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      // End of quiz
      alert(`Quiz finished! Your score: ${score}/${questions.length}`);
      setCurrentQuestionIndex(0);
      setScore(0);
    }
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Shape Identifier Quiz</h3>
      <div className="flex justify-between items-center mb-4 text-white">
        <span>Score: {score}</span>
        <span>Question: {currentQuestionIndex + 1}/{questions.length}</span>
      </div>
      <div className="flex-grow flex flex-col items-center justify-center">
        <p className="text-2xl text-white text-center mb-6">{currentQuestion.question}</p>
        <div className="grid grid-cols-2 gap-4 w-full max-w-md">
          {currentQuestion.options.map(option => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              disabled={isAnswered}
              className={`p-4 rounded-lg text-white font-medium transition-colors ${
                isAnswered
                  ? option === currentQuestion.answer
                    ? 'bg-green-600'
                    : 'bg-red-600 opacity-70'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        {isAnswered && (
          <div className="mt-6 text-center">
            <p className={`text-lg font-bold ${feedback === 'Correct!' ? 'text-green-400' : 'text-red-400'}`}>{feedback}</p>
            <button onClick={handleNext} className="mt-2 bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700">
              {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Restart'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShapeIdentifierQuiz;
