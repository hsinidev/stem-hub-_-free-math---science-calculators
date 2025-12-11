import React, { useState } from 'react';
import LegalModal from './LegalModal';

const Footer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialTab, setInitialTab] = useState('about');

  const openModal = (tab: string) => {
    setInitialTab(tab);
    setIsModalOpen(true);
  };

  return (
    <>
      <footer className="bg-black bg-opacity-40 backdrop-blur-lg mt-16 border-t border-gray-800/50">
        <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <button onClick={() => openModal('about')} className="hover:text-white transition-colors font-medium">About</button>
            <button onClick={() => openModal('contact')} className="hover:text-white transition-colors font-medium">Contact</button>
            <button onClick={() => openModal('guide')} className="hover:text-white transition-colors font-medium">Guide</button>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
            <button onClick={() => openModal('privacy')} className="hover:text-white transition-colors">Privacy Policy</button>
            <button onClick={() => openModal('terms')} className="hover:text-white transition-colors">Terms of Service</button>
            <button onClick={() => openModal('dmca')} className="hover:text-white transition-colors">DMCA</button>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-sm text-gray-500 mb-2">
              &copy; {new Date().getFullYear()} doodax.com. All rights reserved.
            </p>
            <p className="text-sm font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Powered by{' '}
              <a
                href="https://github.com/hsinidev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors underline decoration-indigo-500/30 hover:decoration-indigo-400"
              >
                HSINI MOHAMED
              </a>
            </p>
          </div>
        </div>
      </footer>

      <LegalModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialTab={initialTab}
      />
    </>
  );
};

export default Footer;