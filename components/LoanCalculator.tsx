import React, { useState } from 'react';

interface CalculationResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
}

const LoanCalculator: React.FC = () => {
  const [principal, setPrincipal] = useState<string>('100000');
  const [annualRate, setAnnualRate] = useState<string>('5');
  const [termYears, setTermYears] = useState<string>('30');
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string>('');

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(principal);
    const r = parseFloat(annualRate);
    const t = parseFloat(termYears);

    if (isNaN(p) || isNaN(r) || isNaN(t) || p <= 0 || r <= 0 || t <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setResult(null);
      return;
    }

    setError('');

    const monthlyInterestRate = r / 100 / 12;
    const numberOfPayments = t * 12;
    
    if (monthlyInterestRate === 0) {
       const monthlyPayment = p / numberOfPayments;
       setResult({
          monthlyPayment,
          totalPayment: p,
          totalInterest: 0,
       });
       return;
    }

    const monthlyPayment = (p * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
                           (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    
    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - p;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
    });
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-4">Loan Calculator</h3>
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Form Section */}
        <form onSubmit={handleCalculate} className="space-y-4">
          <div>
            <label htmlFor="principal" className="block text-sm font-medium text-gray-300">Principal ($)</label>
            <input
              type="number"
              id="principal"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="100000"
            />
          </div>
          <div>
            <label htmlFor="annualRate" className="block text-sm font-medium text-gray-300">Annual Rate (%)</label>
            <input
              type="number"
              id="annualRate"
              value={annualRate}
              step="0.01"
              onChange={(e) => setAnnualRate(e.target.value)}
              className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="5"
            />
          </div>
          <div>
            <label htmlFor="termYears" className="block text-sm font-medium text-gray-300">Term (Years)</label>
            <input
              type="number"
              id="termYears"
              value={termYears}
              onChange={(e) => setTermYears(e.target.value)}
              className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="30"
            />
          </div>
           {error && <p className="text-red-400 text-sm -mt-2">{error}</p>}
          <button
            type="submit"
            className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-colors"
          >
            Calculate
          </button>
        </form>
        {/* Results Section */}
        <div>
          {result ? (
            <div className="space-y-4 text-center md:text-left">
              <div>
                  <p className="text-gray-400 text-sm">Monthly Payment</p>
                  <p className="text-2xl font-bold text-green-400">{formatCurrency(result.monthlyPayment)}</p>
              </div>
              <div>
                  <p className="text-gray-400 text-sm">Total Interest</p>
                  <p className="text-lg font-semibold text-white">{formatCurrency(result.totalInterest)}</p>
              </div>
            </div>
          ) : (
            <div className="text-gray-400 text-center md:text-left p-4">
              <p>Results will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoanCalculator;
