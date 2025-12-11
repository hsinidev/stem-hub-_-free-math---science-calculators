import React, { useState, useEffect } from 'react';

type QuestionType = 'mcq' | 'text';

interface Question {
  question: string;
  type: QuestionType;
  options?: string[];
  answer: string;
}

const quizData: Record<string, { title: string; description: string; questions: Question[] }> = {
  basics: {
    title: 'Chemistry Basics',
    description: 'Test your knowledge of fundamental concepts, lab equipment, and states of matter.',
    questions: [
      { question: 'What piece of lab equipment is used to accurately measure the volume of a liquid?', type: 'text', answer: 'Graduated Cylinder' },
      { question: 'What is the pH of a neutral substance?', type: 'mcq', options: ['0', '7', '14', '-7'], answer: '7' },
      { question: 'Which state of matter has a definite volume but no definite shape?', type: 'text', answer: 'Liquid' },
      { question: 'The process of a solid turning directly into a gas is called?', type: 'text', answer: 'Sublimation' },
    ],
  },
  periodicTable: {
    title: 'The Periodic Table',
    description: 'How well do you know the elements, their symbols, groups, and trends?',
    questions: [
      { question: 'What is the chemical symbol for Gold?', type: 'mcq', options: ['Go', 'Au', 'Ag', 'Gd'], answer: 'Au' },
      { question: 'Which element is a noble gas?', type: 'mcq', options: ['Oxygen', 'Hydrogen', 'Neon', 'Chlorine'], answer: 'Neon' },
      { question: 'What is the atomic number of Carbon?', type: 'text', answer: '6' },
      { question: 'The elements in Group 1 are known as the...?', type: 'text', answer: 'Alkali Metals' },
    ],
  },
  reactions: {
    title: 'Chemical Reactions',
    description: 'Challenge yourself with balancing equations and identifying reaction types.',
    questions: [
      { question: 'A reaction that releases heat is called?', type: 'text', answer: 'Exothermic' },
      { question: 'What is the product of the reaction: 2H₂ + O₂ → ?', type: 'text', answer: '2H₂O' },
      { question: 'What type of reaction is A + B → AB?', type: 'mcq', options: ['Decomposition', 'Synthesis', 'Single Replacement', 'Combustion'], answer: 'Synthesis' },
    ],
  },
  organic: {
    title: 'Organic Chemistry',
    description: 'Identify functional groups and name basic organic compounds.',
    questions: [
      { question: 'What is the simplest alkane?', type: 'text', answer: 'Methane' },
      { question: 'The functional group -OH is characteristic of which class of compounds?', type: 'mcq', options: ['Aldehydes', 'Ketones', 'Ethers', 'Alcohols'], answer: 'Alcohols' },
      { question: 'What is the formula for benzene?', type: 'text', answer: 'C6H6' },
    ],
  },
  trivia: {
    title: 'Chemistry Trivia',
    description: 'Fun facts, historical discoveries, and interesting chemical properties.',
    questions: [
      { question: 'Who is often called the "father of the modern periodic table"?', type: 'text', answer: 'Dmitri Mendeleev' },
      { question: 'Which is the most abundant element in the Earth\'s crust?', type: 'mcq', options: ['Iron', 'Silicon', 'Oxygen', 'Aluminum'], answer: 'Oxygen' },
      { question: 'What element is named after a planet?', type: 'text', answer: 'Uranium' },
      { question: 'What gives chili peppers their heat?', type: 'text', answer: 'Capsaicin' },
    ],
  },
};

const ChemistryQuizPage: React.FC = () => {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'quiz', 'results'
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; correctAnswer: string } | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    document.title = "Top Chemistry Quizzes | calculator.doodax.com";
  }, []);

  const startQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setCurrentView('quiz');
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswer('');
    setFeedback(null);
    setIsAnswered(false);
  };

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;

    const quiz = activeQuizId ? quizData[activeQuizId] : null;
    if (!quiz) return;

    const correctAnswer = quiz.questions[currentQuestionIndex].answer;
    const isCorrect = answer.trim().toLowerCase() === correctAnswer.toLowerCase();
    
    setFeedback({ correct: isCorrect, correctAnswer });
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setIsAnswered(true);
  };
  
  const handleNextQuestion = () => {
    const quiz = activeQuizId ? quizData[activeQuizId] : null;
    if (!quiz) return;

    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
      setFeedback(null);
      setIsAnswered(false);
    } else {
      setCurrentView('results');
    }
  };
  
  const handleRestart = () => {
      resetQuiz();
      setCurrentView('quiz');
  };
  
  const goHome = () => {
      resetQuiz();
      setActiveQuizId(null);
      setCurrentView('home');
  };
  
  const renderHome = () => (
    <div className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">Top Chemistry Quizzes</h1>
      <p className="max-w-3xl mx-auto text-lg text-gray-300 mb-12">Select a topic below to test your knowledge!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(quizData).map(([id, { title, description }]) => (
          <div key={id} className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 flex flex-col text-center items-center">
            <h2 className="text-2xl font-bold text-indigo-400 mb-3">{title}</h2>
            <p className="text-gray-400 flex-grow mb-6">{description}</p>
            <button onClick={() => startQuiz(id)} className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
              Start Quiz
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderQuiz = () => {
    if (!activeQuizId) return renderHome();
    const quiz = quizData[activeQuizId];
    const question = quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-white text-center mb-4">{quiz.title}</h1>
        {/* Progress Bar */}
        <div className="bg-gray-700 rounded-full h-4 mb-8">
          <div className="bg-green-500 h-4 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="bg-gray-900 bg-opacity-50 p-8 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
           <p className="text-gray-400 text-lg mb-2">Question {currentQuestionIndex + 1} of {quiz.questions.length}</p>
           <h2 className="text-2xl font-semibold text-white mb-6">{question.question}</h2>

           {question.type === 'mcq' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {question.options?.map(option => {
                      const isCorrect = feedback?.correctAnswer === option;
                      const isSelected = userAnswer === option || (isAnswered && isCorrect);
                      
                      let buttonColor = 'bg-gray-700 hover:bg-gray-600';
                      if(isAnswered) {
                          if (isCorrect) buttonColor = 'bg-green-600';
                          else if (isSelected && !isCorrect) buttonColor = 'bg-red-600';
                      }
                      
                      return (
                          <button key={option} onClick={() => {setUserAnswer(option); handleAnswer(option)}} disabled={isAnswered}
                              className={`p-4 text-lg rounded-lg text-white font-medium transition-colors ${buttonColor}`}>
                              {option}
                          </button>
                      );
                  })}
              </div>
           )}
           
           {question.type === 'text' && (
              <form onSubmit={(e) => { e.preventDefault(); handleAnswer(userAnswer); }} className="space-y-4">
                  <input type="text" value={userAnswer} onChange={(e) => setUserAnswer(e.target.value)} disabled={isAnswered}
                      className="w-full bg-gray-800 border-gray-600 text-white text-lg rounded-md px-4 py-3 focus:ring-indigo-500 focus:border-indigo-500"
                      placeholder="Type your answer here..."
                  />
                  {!isAnswered && <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700">Submit</button>}
              </form>
           )}

           {isAnswered && (
                <div className="mt-6 text-center">
                    {feedback?.correct ? (
                        <p className="text-2xl font-bold text-green-400">Correct!</p>
                    ) : (
                        <p className="text-2xl font-bold text-red-400">Incorrect. The correct answer is: {feedback?.correctAnswer}</p>
                    )}
                    <button onClick={handleNextQuestion} className="mt-4 bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700">
                        {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Show Results'}
                    </button>
                </div>
           )}
        </div>
      </div>
    );
  };
  
  const renderResults = () => {
      if (!activeQuizId) return renderHome();
      const quiz = quizData[activeQuizId];
      const percentage = Math.round((score / quiz.questions.length) * 100);
      
      return (
          <div className="text-center max-w-lg mx-auto bg-gray-900 bg-opacity-50 p-10 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700">
              <h1 className="text-4xl font-extrabold text-white mb-4">Quiz Complete!</h1>
              <p className="text-2xl text-gray-300 mb-6">You got <span className="font-bold text-green-400">{score}</span> out of <span className="font-bold">{quiz.questions.length}</span> correct.</p>
              <p className="text-5xl font-bold text-indigo-400 mb-8">{percentage}%</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={handleRestart} className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700">Try Again</button>
                  <button onClick={goHome} className="flex-1 bg-gray-600 text-white font-bold py-3 rounded-lg hover:bg-gray-700">Back to Home</button>
              </div>
          </div>
      );
  };

  switch (currentView) {
    case 'quiz':
      return renderQuiz();
    case 'results':
      return renderResults();
    default:
      return renderHome();
  }
};

export default ChemistryQuizPage;