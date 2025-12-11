import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';

import App from './App';
import HomePage from './pages/HomePage';
import PhysicsPage from './pages/PhysicsPage';
import ChemistryPage from './pages/ChemistryPage';
import BiologyPage from './pages/BiologyPage';
import GeologyPage from './pages/GeologyPage';
import GeometryPage from './pages/GeometryPage';
import GamesPage from './pages/GamesPage';
import ContactPage from './pages/ContactPage';
import BlogListPage from './pages/BlogListPage';
import BlogPostPage from './pages/BlogPostPage';
import StaticPage from './pages/StaticPage';
import ChemistryQuizPage from './pages/ChemistryQuizPage';

// Game Pages
import MentalMathPage from './pages/games/MentalMathPage';
import TimesTablesPage from './pages/games/TimesTablesPage';
import NumberSequencePage from './pages/games/NumberSequencePage';
import EquationSolverPage from './pages/games/EquationSolverPage';
import FractionFighterPage from './pages/games/FractionFighterPage';
import DecimalDashPage from './pages/games/DecimalDashPage';
import PrimePickerPage from './pages/games/PrimePickerPage';
import ComparisonGamePage from './pages/games/ComparisonGamePage';
import ConversionQuizPage from './pages/games/ConversionQuizPage';
import PemdasQuizPage from './pages/games/PemdasQuizPage';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="physics" element={<PhysicsPage />} />
          <Route path="chemistry" element={<ChemistryPage />} />
          <Route path="biology" element={<BiologyPage />} />
          <Route path="geology" element={<GeologyPage />} />
          <Route path="geometry" element={<GeometryPage />} />
          <Route path="games" element={<GamesPage />} />
          
          <Route path="games/mental-math" element={<MentalMathPage />} />
          <Route path="games/times-tables" element={<TimesTablesPage />} />
          <Route path="games/number-sequence" element={<NumberSequencePage />} />
          <Route path="games/equation-solver" element={<EquationSolverPage />} />
          <Route path="games/fraction-fighter" element={<FractionFighterPage />} />
          <Route path="games/decimal-dash" element={<DecimalDashPage />} />
          <Route path="games/prime-picker" element={<PrimePickerPage />} />
          <Route path="games/comparison-game" element={<ComparisonGamePage />} />
          <Route path="games/conversion-quiz" element={<ConversionQuizPage />} />
          <Route path="games/pemdas-quiz" element={<PemdasQuizPage />} />
          
          <Route path="contact" element={<ContactPage />} />
          <Route path="blog" element={<BlogListPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="p/:slug" element={<StaticPage />} />

          <Route path="chemistry-quiz" element={<ChemistryQuizPage />} />

        </Route>
      </Routes>
    </HashRouter>
  </React.StrictMode>
);