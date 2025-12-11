import React, { useState } from 'react';

const ProjectileMotionSimulator: React.FC = () => {
  const [initialVelocity, setInitialVelocity] = useState('25');
  const [angle, setAngle] = useState('45');
  const [initialHeight, setInitialHeight] = useState('0');
  const [gravity, setGravity] = useState('9.81');
  
  const [results, setResults] = useState<{ time: number; range: number; maxHeight: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResults(null);

    const v0 = parseFloat(initialVelocity);
    const theta_deg = parseFloat(angle);
    const y0 = parseFloat(initialHeight);
    const g = parseFloat(gravity);

    if (isNaN(v0) || isNaN(theta_deg) || isNaN(y0) || isNaN(g)) {
      setError('Please enter valid numbers for all fields.');
      return;
    }
    if (v0 < 0) {
      setError('Initial velocity must be non-negative.');
      return;
    }
    if (theta_deg < 0 || theta_deg > 90) {
      setError('Angle must be between 0 and 90 degrees.');
      return;
    }
     if (y0 < 0) {
      setError('Initial height cannot be negative.');
      return;
    }
    if (g <= 0) {
      setError('Gravity must be a positive value.');
      return;
    }

    const theta_rad = theta_deg * (Math.PI / 180);
    const v0x = v0 * Math.cos(theta_rad);
    const v0y = v0 * Math.sin(theta_rad);

    // Using the quadratic formula to find time of flight: y(t) = y0 + v0y*t - 0.5*g*t^2 = 0
    const time = (v0y + Math.sqrt(v0y * v0y + 2 * g * y0)) / g;
    
    // Horizontal range
    const range = v0x * time;
    
    // Max height from launch point is (v0y^2) / (2g). Total max height is y0 + that.
    const maxHeight = y0 + (v0y * v0y) / (2 * g);

    setResults({
      time: time,
      range: range,
      maxHeight: maxHeight,
    });
  };
  
  const clearFields = () => {
    setInitialVelocity('25');
    setAngle('45');
    setInitialHeight('0');
    setGravity('9.81');
    setResults(null);
    setError(null);
  };

  return (
    <div className="bg-gray-900 bg-opacity-50 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-gray-700 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-2">Projectile Motion Calculator</h3>
      <p className="text-gray-400 text-sm mb-4">Calculate flight time, distance, and max height.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        <form onSubmit={handleCalculate} className="space-y-3">
          <div>
            <label htmlFor="initialVelocity" className="block text-sm font-medium text-gray-300">Initial Velocity (m/s)</label>
            <input type="number" step="any" id="initialVelocity" value={initialVelocity} onChange={(e) => setInitialVelocity(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" />
          </div>
          <div>
            <label htmlFor="angle" className="block text-sm font-medium text-gray-300">Launch Angle (°)</label>
            <input type="number" step="any" id="angle" value={angle} onChange={(e) => setAngle(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" />
          </div>
          <div>
            <label htmlFor="initialHeight" className="block text-sm font-medium text-gray-300">Initial Height (m)</label>
            <input type="number" step="any" id="initialHeight" value={initialHeight} onChange={(e) => setInitialHeight(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" />
          </div>
           <div>
            <label htmlFor="gravity" className="block text-sm font-medium text-gray-300">Gravity (m/s²)</label>
            <input type="number" step="any" id="gravity" value={gravity} onChange={(e) => setGravity(e.target.value)} className="mt-1 w-full bg-gray-800 border-gray-600 text-white rounded-md px-3 py-2" />
          </div>
          <div className="flex space-x-4 pt-2">
            <button type="submit" className="flex-1 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">Calculate</button>
            <button type="button" onClick={clearFields} className="flex-1 justify-center py-2 px-4 border border-gray-500 rounded-md shadow-sm text-sm font-medium text-white bg-gray-600 hover:bg-gray-700">Clear</button>
          </div>
        </form>

        <div className="mt-4 md:mt-0 flex items-center justify-center">
          {error ? (
             <p className="text-red-400 text-center p-4 bg-red-900/20 rounded-lg">{error}</p>
          ) : results ? (
            <div className="text-center space-y-4 w-full">
                <p className="text-gray-400 font-bold">Results</p>
                <div className="p-3 bg-gray-800 rounded-lg">
                    <p className="text-sm text-gray-300">Time of Flight</p>
                    <p className="text-xl font-bold text-green-400">{results.time.toFixed(2)} s</p>
                </div>
                 <div className="p-3 bg-gray-800 rounded-lg">
                    <p className="text-sm text-gray-300">Horizontal Range</p>
                    <p className="text-xl font-bold text-green-400">{results.range.toFixed(2)} m</p>
                </div>
                 <div className="p-3 bg-gray-800 rounded-lg">
                    <p className="text-sm text-gray-300">Maximum Height</p>
                    <p className="text-xl font-bold text-green-400">{results.maxHeight.toFixed(2)} m</p>
                </div>
            </div>
          ) : (
            <div className="text-gray-500 text-center p-4">
              <p>Results will be displayed here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectileMotionSimulator;
