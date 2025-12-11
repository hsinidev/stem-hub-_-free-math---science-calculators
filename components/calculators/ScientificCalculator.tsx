import React, { useState } from 'react';

const ScientificCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');

  const handleInput = (value: string) => {
    if (display === 'Error') {
      setDisplay(value);
      return;
    }
    if (display === '0' && value !== '.') {
      setDisplay(value);
    } else {
      setDisplay(prev => prev + value);
    }
  };
  
  const handleFunction = (func: string) => {
    if (display === 'Error') {
      setDisplay(`${func}(`);
      return;
    }
    setDisplay(prev => (prev === '0' ? `${func}(` : prev + `${func}(`));
  };
  
  const handleSymbol = (symbol: string) => {
      if (display === 'Error') {
          setDisplay(symbol);
          return;
      }
      setDisplay(prev => {
          if (prev === '0') return symbol;
          const lastChar = prev.slice(-1);
          // Add a multiplier if the last character is a number, parenthesis or another symbol
          if (!isNaN(parseInt(lastChar, 10)) || lastChar === ')' || lastChar === 'π') {
              return prev + '*' + symbol;
          }
          return prev + symbol;
      });
  };

  const clear = () => {
    setDisplay(prev => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const allClear = () => {
    setDisplay('0');
  };

  const calculateResult = () => {
    try {
      if (display === 'Error') return;
      // Replace symbols with their Math equivalents
      let expr = display
        .replace(/\^/g, '**')
        .replace(/√/g, 'Math.sqrt')
        .replace(/sin/g, 'Math.sin')
        .replace(/cos/g, 'Math.cos')
        .replace(/tan/g, 'Math.tan')
        .replace(/log/g, 'Math.log10')
        .replace(/ln/g, 'Math.log')
        .replace(/π/g, 'Math.PI');

      // Basic validation to prevent errors with trailing operators
      if (expr.trim() === '' || /[+\-*/^]$/.test(expr.trim())) {
          throw new Error("Invalid Expression");
      }
      
      const result = eval(expr);

      if (result === Infinity || isNaN(result)) {
        throw new Error("Calculation Error");
      }

      setDisplay(String(result));
    } catch (error) {
      setDisplay('Error');
    }
  };
  
  // --- Button Components ---
  const Button: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode }> = ({ onClick, className = '', children }) => (
      <button onClick={onClick} className={`bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-lg text-lg transition-colors flex items-center justify-center ${className}`}>
        {children}
      </button>
  );
  
  const FunctionButton: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode }> = ({ onClick, className = '', children }) => (
     <Button onClick={onClick} className={`bg-gray-600 hover:bg-gray-500 ${className}`} children={children} />
  );
  
  const OperatorButton: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode }> = ({ onClick, className = '', children }) => (
     <Button onClick={onClick} className={`bg-orange-500 hover:bg-orange-600 ${className}`} children={children} />
  );

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Scientific Calculator</h3>
      <div className="bg-gray-800 text-white text-3xl text-right rounded-lg p-4 mb-4 font-mono break-all h-20 flex items-center justify-end overflow-x-auto">
        <span>{display}</span>
      </div>
      <div className="grid grid-cols-5 gap-2 flex-grow">
        {/* Row 1 */}
        <FunctionButton onClick={() => handleFunction('sin')}>sin</FunctionButton>
        <FunctionButton onClick={() => handleFunction('cos')}>cos</FunctionButton>
        <FunctionButton onClick={() => handleFunction('tan')}>tan</FunctionButton>
        <Button onClick={() => handleInput('(')}>(</Button>
        <Button onClick={() => handleInput(')')}>)</Button>
        {/* Row 2 */}
        <FunctionButton onClick={() => handleFunction('log')}>log</FunctionButton>
        <FunctionButton onClick={() => handleFunction('ln')}>ln</FunctionButton>
        <FunctionButton onClick={() => handleInput('^')}>^</FunctionButton>
        <FunctionButton onClick={() => handleFunction('√')}>√</FunctionButton>
        <Button onClick={clear} className="bg-red-600 hover:bg-red-700">C</Button>
        {/* Row 3 */}
        <Button onClick={() => handleInput('7')}>7</Button>
        <Button onClick={() => handleInput('8')}>8</Button>
        <Button onClick={() => handleInput('9')}>9</Button>
        <OperatorButton onClick={() => handleInput('/')}>/</OperatorButton>
        <Button onClick={allClear} className="bg-red-600 hover:bg-red-700">AC</Button>
        {/* Row 4 */}
        <Button onClick={() => handleInput('4')}>4</Button>
        <Button onClick={() => handleInput('5')}>5</Button>
        <Button onClick={() => handleInput('6')}>6</Button>
        <OperatorButton onClick={() => handleInput('*')}>*</OperatorButton>
        <FunctionButton onClick={() => handleSymbol('π')}>π</FunctionButton>
        {/* Row 5 */}
        <Button onClick={() => handleInput('1')}>1</Button>
        <Button onClick={() => handleInput('2')}>2</Button>
        <Button onClick={() => handleInput('3')}>3</Button>
        <OperatorButton onClick={() => handleInput('-')}>-</OperatorButton>
        <Button onClick={calculateResult} className="row-span-2 bg-indigo-600 hover:bg-indigo-700 text-2xl">=</Button>
        {/* Row 6 */}
        <Button onClick={() => handleInput('0')} className="col-span-2">0</Button>
        <Button onClick={() => handleInput('.')}>.</Button>
        <OperatorButton onClick={() => handleInput('+')}>+</OperatorButton>
      </div>
    </div>
  );
};

export default ScientificCalculator;