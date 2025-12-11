import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// This component will scroll the window to the top on every route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <div className="text-white min-h-screen flex flex-col font-sans relative">
      <ScrollToTop />
      <Header />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 z-10 my-8">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default App;
