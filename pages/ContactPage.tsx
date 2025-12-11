import React, { useEffect } from 'react';

const ContactPage: React.FC = () => {
   useEffect(() => {
    document.title = "Contact Us | Financial Calculator";
  }, []);

  return (
    <div className="max-w-3xl mx-auto text-center py-16">
       <div className="bg-gray-900 bg-opacity-50 p-10 rounded-lg shadow-lg backdrop-blur-sm border border-gray-700">
        <h1 className="text-4xl font-bold text-white mb-6">Contact Us</h1>
        <p className="text-lg text-gray-300">
          For any inquiries, please email us at:{' '}
          <a href="mailto:hsini.web@gmail.com" className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
            hsini.web@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
