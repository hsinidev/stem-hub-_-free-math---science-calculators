import React, { useState, useEffect } from 'react';

const AlgebraQuiz: React.FC = () => {
  const [question, setQuestion] = useState<{ text: string; answer: number } | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [questionsAsked, setQuestionsAsked] = useState(0);

  const generateQuestion = () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const x = Math.floor(Math.random() * 10) + 1;
    
    // Equation: ax + b = c
    const c = a * x + b;
    setQuestion({ text: `${a}x + ${b} = ${c}`, answer: x });
    
    setUserAnswer('');
    setFeedback('');
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question) return;

    const answerNum = parseFloat(userAnswer);
    if (isNaN(answerNum)) {
      setFeedback('Please enter a number.');
      return;
    }

    if (answerNum === question.answer) {
      setFeedback('Correct!');
      setScore(s => s + 1);
    } else {
      setFeedback(`Incorrect. The answer was x = ${question.answer}.`);
    }
    setQuestionsAsked(q => q + 1);

    setTimeout(() => {
      generateQuestion();
    }, 1500);
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Simple Algebra Quiz</h3>
      <div className="flex justify-between items-center mb-4 text-white">
        <span>Score: {score} / {questionsAsked}</span>
      </div>
      {question && (
        <form onSubmit={handleSubmit} className="flex-grow flex flex-col items-center justify-center">
          <p className="text-3xl font-mono text-white mb-2">Solve for x:</p>
          <p className="text-4xl font-mono text-white mb-6">
            {question.text}
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-2xl text-white">x =</span>
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="text-center text-2xl w-32 bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
              autoFocus
            />
          </div>
          <button type="submit" className="mt-4 w-48 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">
            Submit
          </button>
          {feedback && <p className={`mt-4 text-lg font-bold ${feedback === 'Correct!' ? 'text-green-400' : 'text-red-400'}`}>{feedback}</p>}
        </form>
      )}
    </div>
  );
};

export default AlgebraQuiz;
