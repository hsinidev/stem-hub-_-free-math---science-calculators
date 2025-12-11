import React, { useState } from 'react';

const BasicCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [currentValue, setCurrentValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const handleInput = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };
  
  const handleDecimal = () => {
    if (waitingForOperand) {
        setDisplay('0.');
        setWaitingForOperand(false);
        return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };
  
  const handleOperator = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (currentValue === null) {
      setCurrentValue(inputValue);
    } else if (operator) {
      const result = calculate(currentValue, inputValue, operator);
      setCurrentValue(result);
      setDisplay(String(result));
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };
  
  const calculate = (firstOperand: number, secondOperand: number, op: string) => {
    switch (op) {
      case '+': return firstOperand + secondOperand;
      case '-': return firstOperand - secondOperand;
      case '*': return firstOperand * secondOperand;
      case '/': return firstOperand / secondOperand;
      default: return secondOperand;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);
    if (operator && currentValue !== null) {
      const result = calculate(currentValue, inputValue, operator);
      setCurrentValue(null);
      setOperator(null);
      setDisplay(String(result));
      setWaitingForOperand(false);
    }
  };
  
  const allClear = () => {
    setDisplay('0');
    setCurrentValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };
  
  const Button: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode }> = ({ onClick, className = '', children }) => (
      <button onClick={onClick} className={`bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-lg text-xl transition-colors flex items-center justify-center ${className}`}>
        {children}
      </button>
  );

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Basic Calculator</h3>
      <div className="bg-gray-800 text-white text-4xl text-right rounded-lg p-4 mb-4 font-mono break-all h-20 flex items-center justify-end overflow-x-auto">
        <span>{display}</span>
      </div>
      <div className="grid grid-cols-4 gap-2 flex-grow">
        <Button onClick={allClear} className="col-span-2 bg-red-600 hover:bg-red-700">AC</Button>
        <Button onClick={() => setDisplay(String(parseFloat(display) * -1))}>+/-</Button>
        <Button onClick={() => handleOperator('/')} className="bg-orange-500 hover:bg-orange-600">/</Button>
        
        <Button onClick={() => handleInput('7')}>7</Button>
        <Button onClick={() => handleInput('8')}>8</Button>
        <Button onClick={() => handleInput('9')}>9</Button>
        <Button onClick={() => handleOperator('*')} className="bg-orange-500 hover:bg-orange-600">*</Button>

        <Button onClick={() => handleInput('4')}>4</Button>
        <Button onClick={() => handleInput('5')}>5</Button>
        <Button onClick={() => handleInput('6')}>6</Button>
        <Button onClick={() => handleOperator('-')} className="bg-orange-500 hover:bg-orange-600">-</Button>

        <Button onClick={() => handleInput('1')}>1</Button>
        <Button onClick={() => handleInput('2')}>2</Button>
        <Button onClick={() => handleInput('3')}>3</Button>
        <Button onClick={() => handleOperator('+')} className="bg-orange-500 hover:bg-orange-600">+</Button>

        <Button onClick={() => handleInput('0')} className="col-span-2">0</Button>
        <Button onClick={handleDecimal}>.</Button>
        <Button onClick={handleEquals} className="bg-indigo-600 hover:bg-indigo-700">=</Button>
      </div>
    </div>
  );
};

export default BasicCalculator;
