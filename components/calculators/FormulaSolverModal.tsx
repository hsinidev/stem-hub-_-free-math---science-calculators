import React from 'react';

interface FormulaSolverModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  formula: string;
  children: React.ReactNode;
}

const FormulaSolverModal: React.FC<FormulaSolverModalProps> = ({ isOpen, onClose, title, formula, children }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-900 bg-opacity-80 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-700 w-full max-w-2xl p-6 sm:p-8 transform transition-all"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-bold text-white">{title}</h3>
            <p className="text-lg text-indigo-400 font-mono mt-1">{formula}</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default FormulaSolverModal;
