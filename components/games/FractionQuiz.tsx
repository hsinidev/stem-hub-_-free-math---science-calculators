import React, { useState, useEffect } from 'react';

// Helper to find the greatest common divisor
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;

const FractionQuiz: React.FC = () => {
  const [question, setQuestion] = useState<{ n1: number; d1: number; n2: number; d2: number; op: string; answer: { n: number; d: number } } | null>(null);
  const [userAnswerN, setUserAnswerN] = useState('');
  const [userAnswerD, setUserAnswerD] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);

  const generateQuestion = () => {
    let n1 = Math.floor(Math.random() * 9) + 1;
    let d1 = Math.floor(Math.random() * 9) + 1;
    let n2 = Math.floor(Math.random() * 9) + 1;
    let d2 = Math.floor(Math.random() * 9) + 1;
    const op = ['+', '-'][Math.floor(Math.random() * 2)];

    if (op === '-' && (n1 / d1) < (n2 / d2)) {
      [n1, n2] = [n2, n1];
      [d1, d2] = [d2, d1];
    }
    
    let ansN, ansD;
    if (op === '+') {
      ansN = n1 * d2 + n2 * d1;
      ansD = d1 * d2;
    } else {
      ansN = n1 * d2 - n2 * d1;
      ansD = d1 * d2;
    }
    
    const commonDivisor = gcd(ansN, ansD);
    const answer = { n: ansN / commonDivisor, d: ansD / commonDivisor };

    setQuestion({ n1, d1, n2, d2, op, answer });
    setUserAnswerN('');
    setUserAnswerD('');
    setFeedback('');
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question) return;
    
    const userN = parseInt(userAnswerN, 10);
    const userD = parseInt(userAnswerD, 10);

    if (isNaN(userN) || isNaN(userD)) {
      setFeedback('Please enter both numerator and denominator.');
      return;
    }

    if (userN === question.answer.n && userD === question.answer.d) {
      setFeedback('Correct!');
      setScore(s => s + 1);
      setTimeout(generateQuestion, 1500);
    } else {
      setFeedback(`Incorrect. The answer was ${question.answer.n}/${question.answer.d}.`);
    }
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Fraction Quiz</h3>
      <div className="flex justify-between items-center mb-4 text-white">
        <span>Score: {score}</span>
      </div>

      {question && (
        <form onSubmit={handleSubmit} className="flex-grow flex flex-col items-center justify-center">
          <div className="flex items-center text-4xl text-white font-mono space-x-4">
            <div className="flex flex-col items-center"><span>{question.n1}</span><hr className="w-full" /><span>{question.d1}</span></div>
            <span>{question.op}</span>
            <div className="flex flex-col items-center"><span>{question.n2}</span><hr className="w-full" /><span>{question.d2}</span></div>
            <span>=</span>
            <div className="flex flex-col items-center">
              <input type="number" value={userAnswerN} onChange={e => setUserAnswerN(e.target.value)} className="w-16 text-center bg-gray-800 rounded"/>
              <hr className="w-full"/>
              <input type="number" value={userAnswerD} onChange={e => setUserAnswerD(e.target.value)} className="w-16 text-center bg-gray-800 rounded"/>
            </div>
          </div>
          <button type="submit" className="mt-6 w-48 bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">
            Submit
          </button>
          {feedback && <p className={`mt-4 text-lg font-bold ${feedback === 'Correct!' ? 'text-green-400' : 'text-red-400'}`}>{feedback}</p>}
        </form>
      )}
    </div>
  );
};

export default FractionQuiz;
