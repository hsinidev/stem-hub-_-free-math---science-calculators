import React, { useState } from 'react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab: string;
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, initialTab }) => {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (!isOpen) return null;

  // Simple tab switcher content
  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">About STEM Hub</h3>
            <p>Welcome to <strong>doodax.com</strong>. We are dedicated to providing free, high-quality educational tools for students, teachers, and professionals worldwide.</p>
            <p>Our mission is to democratize access to scientific calculation tools, interactive models, and financial planning resources.</p>
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Contact Us</h3>
            <p>We value your feedback and inquiries.</p>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <p className="text-sm text-gray-400">Email Support</p>
              <p className="text-lg text-indigo-400 font-medium">hsini.web@gmail.com</p>
            </div>
            <p>Please allow 24-48 hours for a response to specific inquiries.</p>
          </div>
        );
      case 'privacy':
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Privacy Policy</h3>
            <p className="text-sm text-gray-400">Last Updated: May 2024</p>
            <p>At doodax.com, the privacy of our visitors is of extreme importance to us. This privacy policy document outlines the types of personal information is received and collected by doodax.com and how it is used.</p>
            <h4 className="text-lg font-bold text-white mt-4">Log Files</h4>
            <p>Like many other Web sites, doodax.com makes use of log files. The information inside the log files includes internet protocol ( IP ) addresses, type of browser, Internet Service Provider ( ISP ), date/time stamp, referring/exit pages, and number of clicks to analyze trends, administer the site, track user’s movement around the site, and gather demographic information.</p>
            <h4 className="text-lg font-bold text-white mt-4">Cookies and Web Beacons</h4>
            <p>doodax.com does use cookies to store information about visitors preferences, record user-specific information on which pages the user access or visit, customize Web page content based on visitors browser type or other information that the visitor sends via their browser.</p>
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">Terms of Service</h3>
            <p>By accessing this website, you are agreeing to be bound by these web site Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
            <h4 className="text-lg font-bold text-white mt-4">Use License</h4>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on doodax.com's web site for personal, non-commercial transitory viewing only.</p>
            <h4 className="text-lg font-bold text-white mt-4">Disclaimer</h4>
            <p>The materials on doodax.com's web site are provided "as is". doodax.com makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties.</p>
          </div>
        );
      case 'dmca':
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">DMCA / Copyright</h3>
            <p>We respect the intellectual property rights of others. It is our policy to respond to any claim that Content posted on the Service infringes on the copyright or other intellectual property rights of any person or entity.</p>
            <p>If you are a copyright owner, or authorized on behalf of one, and you believe that the copyrighted work has been copied in a way that constitutes copyright infringement, please submit your claim via email to <strong>hsini.web@gmail.com</strong>.</p>
          </div>
        );
      case 'guide':
        return (
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">User Guide</h3>
                <p>Navigate through the top menu to access different scientific disciplines. Most calculators are self-explanatory: simply input your known values and press "Calculate".</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-300">
                    <li><strong>Physics:</strong> Motion, energy, and electrical solvers.</li>
                    <li><strong>Chemistry:</strong> Balancing equations and molar mass.</li>
                    <li><strong>Games:</strong> Educational tools to sharpen math skills.</li>
                </ul>
            </div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
    { id: 'guide', label: 'Guide' },
    { id: 'privacy', label: 'Privacy' },
    { id: 'terms', label: 'Terms' },
    { id: 'dmca', label: 'DMCA' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-[60] p-4" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
        
        {/* Header / Warning */}
        <div className="bg-indigo-900/50 p-4 border-b border-indigo-500/30 flex justify-between items-center">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center">
                    <svg className="w-6 h-6 mr-2 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Legal & Compliance Information
                </h2>
                <p className="text-xs text-indigo-200 mt-1">Please read the following information carefully regarding doodax.com policies.</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-48 bg-gray-950/50 border-b md:border-b-0 md:border-r border-gray-800 p-2 overflow-x-auto md:overflow-y-auto flex md:block">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-3 text-left w-full rounded-md mb-1 text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <div className="flex-grow p-6 md:p-8 overflow-y-auto prose prose-invert max-w-none">
                {renderContent()}
            </div>
        </div>

        {/* Footer of Modal */}
        <div className="p-4 border-t border-gray-800 bg-gray-950/50 flex justify-end">
            <button onClick={onClose} className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-md font-medium transition-colors">
                Close
            </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;