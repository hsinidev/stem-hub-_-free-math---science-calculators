import React, { useState, useEffect } from 'react';

const MultiplicationPractice: React.FC = () => {
  const [selectedTable, setSelectedTable] = useState(7);
  const [question, setQuestion] = useState<{ a: number; b: number; answer: number } | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [streak, setStreak] = useState(0);

  const generateQuestion = () => {
    const a = selectedTable;
    const b = Math.floor(Math.random() * 12) + 1;
    setQuestion({ a, b, answer: a * b });
    setUserAnswer('');
    setFeedback('');
  };

  useEffect(() => {
    generateQuestion();
  }, [selectedTable]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question) return;

    const answerNum = parseInt(userAnswer, 10);
    if (isNaN(answerNum)) {
      setFeedback('Enter a number.');
      return;
    }

    if (answerNum === question.answer) {
      setFeedback('Correct!');
      setStreak(s => s + 1);
      setTimeout(generateQuestion, 1000);
    } else {
      setFeedback(`Try again!`);
      setStreak(0);
    }
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Multiplication Practice</h3>
      <div className="flex justify-between items-center mb-4">
        <div className="text-white">
          <label htmlFor="table-select" className="mr-2">Practice Table:</label>
          <select
            id="table-select"
            value={selectedTable}
            onChange={(e) => setSelectedTable(parseInt(e.target.value, 10))}
            className="bg-gray-800 border-gray-600 text-white rounded-md px-2 py-1"
          >
            {[...Array(12).keys()].map(i => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
        </div>
        <span className="text-white">Streak: {streak}</span>
      </div>

      {question && (
        <form onSubmit={handleSubmit} className="flex-grow flex flex-col items-center justify-center">
          <p className="text-5xl font-mono text-white mb-6">
            {question.a} × {question.b}
          </p>
          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            className="text-center text-3xl w-48 bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2"
            autoFocus
          />
          <button type="submit" className="mt-4 w-48 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">
            Check
          </button>
          {feedback && <p className={`mt-4 text-lg font-bold ${feedback === 'Correct!' ? 'text-green-400' : 'text-yellow-400'}`}>{feedback}</p>}
        </form>
      )}
    </div>
  );
};

export default MultiplicationPractice;
