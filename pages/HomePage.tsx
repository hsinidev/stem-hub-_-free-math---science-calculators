import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import LoanCalculator from '../components/LoanCalculator';
import ScientificCalculator from '../components/calculators/ScientificCalculator';
import BasicCalculator from '../components/calculators/BasicCalculator';
import PeriodicTable from '../components/chemistry/PeriodicTable';

const featuredTools = [
  { title: "Physics", description: "Calculators for mechanics, electricity, and motion.", path: "/physics", icon: "⚛️" },
  { title: "Chemistry", description: "Interactive periodic table, molar mass, and more.", path: "/chemistry", icon: "🧪" },
  { title: "Biology", description: "3D models, genetics solvers, and databases.", path: "/biology", icon: "🧬" },
  { title: "Geology", description: "Interactive models of Earth's structure and history.", path: "/geology", icon: "🌍" },
  { title: "Geometry", description: "Solvers for 2D and 3D shapes.", path: "/geometry", icon: "📐" },
  { title: "Math Games", description: "Fun, interactive games to sharpen your skills.", path: "/games", icon: "🎮" },
];

const HomePage: React.FC = () => {
  const [isArticleExpanded, setIsArticleExpanded] = useState(false);

  useEffect(() => {
    document.title = "STEM Hub | Free Math, Science & Finance Calculators - doodax.com";
  }, []);

  return (
    <div className="py-10 relative">
      <div className="text-center mb-20 relative z-10">
        <span className="inline-block py-1 px-3 rounded-full bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 text-sm font-semibold mb-4 backdrop-blur-md">
          New: Interactive Biology Models
        </span>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-2xl">
          The Ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">STEM Hub</span>
        </h1>
        <p className="max-w-3xl mx-auto text-xl text-gray-300 leading-relaxed">
          Your one-stop destination for free, powerful calculators, interactive tools, and resources for science, technology, engineering, and math.
        </p>
      </div>

      <div className="space-y-24 relative z-10">
        <section id="featured-tools">
           <div className="flex items-center justify-center mb-10">
             <div className="h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-full max-w-lg opacity-50"></div>
           </div>
           <h2 className="text-3xl font-bold text-white tracking-tight mb-10 text-center">Featured Tools & Sections</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {featuredTools.map(tool => (
               <Link to={tool.path} key={tool.title} className="group bg-gray-900/40 backdrop-blur-md p-8 rounded-3xl border border-gray-700/50 flex flex-col text-center items-center hover:border-indigo-500/50 hover:bg-gray-800/60 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(79,70,229,0.15)]">
                 <div className="text-6xl mb-6 filter drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">{tool.icon}</div>
                 <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">{tool.title}</h3>
                 <p className="text-gray-400 flex-grow leading-relaxed">{tool.description}</p>
               </Link>
             ))}
           </div>
        </section>

        <section id="key-calculators">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-8 text-center">Key Calculators</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <BasicCalculator />
            <ScientificCalculator />
          </div>
        </section>

        <section id="finance-tools">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-8 text-center">Finance Tools</h2>
          <div className="max-w-4xl mx-auto">
            <LoanCalculator />
          </div>
        </section>

        <section id="periodic-table">
           <h2 className="text-3xl font-bold text-white tracking-tight mb-8 text-center">Explore the Interactive Periodic Table</h2>
           <PeriodicTable />
        </section>

        {/* SEO ARTICLE SECTION */}
        <section className="max-w-5xl mx-auto mt-24 bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden relative">
            <div className={`p-8 md:p-12 transition-all duration-700 ease-in-out ${isArticleExpanded ? '' : 'max-h-48 overflow-hidden'}`}>
                <article className="prose prose-invert prose-lg max-w-none">
                    <h1 className="text-4xl font-bold text-center mb-8 text-indigo-300">Comprehensive Guide to Online STEM Calculators, Financial Tools, and Educational Resources</h1>
                    
                    <p className="lead text-xl text-gray-300 text-center mb-8">
                        Welcome to <strong>doodax.com</strong>, the premier digital ecosystem designed to empower students, educators, engineers, and financial planners with precision tools. In an era where data drives decisions, having instant access to accurate calculation engines—from <em>Quantum Physics</em> simulations to <em>Mortgage Amortization</em> schedules—is indispensable. This comprehensive guide explores the vast capabilities of our STEM Hub.
                    </p>

                    {/* Table of Contents */}
                    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 mb-8">
                        <h2 className="text-2xl font-bold mb-4 text-white">Table of Contents</h2>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <li><a href="#importance" className="text-indigo-400 hover:underline">The Importance of Digital STEM Tools</a></li>
                            <li><a href="#financial" className="text-indigo-400 hover:underline">Mastering Personal Finance with Calculators</a></li>
                            <li><a href="#science" className="text-indigo-400 hover:underline">Scientific Computing: Physics & Chemistry</a></li>
                            <li><a href="#biology" className="text-indigo-400 hover:underline">Biological Models and Genetic Solvers</a></li>
                            <li><a href="#math" className="text-indigo-400 hover:underline">Gamified Mathematics Learning</a></li>
                            <li><a href="#faq" className="text-indigo-400 hover:underline">Frequently Asked Questions (FAQ)</a></li>
                        </ul>
                    </div>

                    <h2 id="importance" className="text-3xl font-bold text-white mt-10 mb-4">The Importance of Digital STEM Tools in Modern Education</h2>
                    <p>
                        Science, Technology, Engineering, and Mathematics (STEM) form the backbone of modern innovation. However, the complexity of calculations involved in these fields often creates a barrier to entry. <strong>doodax.com</strong> removes these barriers by providing intuitive, web-based interfaces for complex algorithms.
                    </p>
                    <p>
                        Whether you are balancing a chemical equation or calculating the velocity of a projectile, our tools reduce cognitive load, allowing learners to focus on <em>concepts</em> rather than arithmetic drudgery. This aligns with modern pedagogical shifts towards inquiry-based learning, where interactive models (like our 3D cell visualizers) replace static textbook diagrams.
                    </p>

                    <h2 id="financial" className="text-3xl font-bold text-white mt-10 mb-4">Mastering Personal Finance with Precision Calculators</h2>
                    <p>
                        Financial literacy is a critical life skill. Our suite of financial tools allows users to forecast their economic future with laboratory precision.
                    </p>
                    <h3 className="text-2xl font-semibold text-indigo-300 mt-6">Loan and Mortgage Calculation</h3>
                    <p>
                        Understanding the true cost of debt is vital. Our <strong>Loan Calculator</strong> doesn't just show a monthly payment; it breaks down the amortization schedule, revealing how much of your money goes toward principal versus interest over time. This is essential for:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Home Buyers:</strong> Comparing 15-year vs. 30-year mortgages.</li>
                        <li><strong>Car Shoppers:</strong> Understanding how interest rates impact total loan cost.</li>
                        <li><strong>Students:</strong> Planning student loan repayment strategies.</li>
                    </ul>
                    <h3 className="text-2xl font-semibold text-indigo-300 mt-6">Compound Interest & Investment</h3>
                    <p>
                        Einstein famously called compound interest the "eighth wonder of the world." Our <strong>Compound Interest Calculator</strong> visualizes this phenomenon, showing how small, regular contributions can grow into substantial wealth over decades. We also provide the "Rule of 72" solver for quick mental estimates.
                    </p>

                    <h2 id="science" className="text-3xl font-bold text-white mt-10 mb-4">Scientific Computing: Physics & Chemistry</h2>
                    <p>
                        The core of <strong>doodax.com</strong> lies in its rigorous scientific engines. We bridge the gap between theoretical formulas and practical application.
                    </p>
                    
                    <h3 className="text-2xl font-semibold text-indigo-300 mt-6">Physics: From Kinematics to Circuitry</h3>
                    <p>
                        Physics problems often involve multi-step variable isolation. Our solvers handle:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Kinematics:</strong> Solves for displacement, initial velocity, final velocity, acceleration, or time (SUVAT equations) automatically.</li>
                        <li><strong>Projectile Motion:</strong> Visualizes trajectories, calculating max height and range given angle and velocity.</li>
                        <li><strong>Ohm's Law:</strong> A fundamental tool for electrical engineering students to calculate Voltage, Current, and Resistance relationships.</li>
                    </ul>

                    <h3 className="text-2xl font-semibold text-indigo-300 mt-6">Chemistry: Stoichiometry & The Elements</h3>
                    <p>
                        Chemistry is the study of matter and change. Our tools simplify the quantitative aspects of this science:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Interactive Periodic Table:</strong> A deep-dive database providing electron configurations, melting points, and historical data for all 118 elements.</li>
                        <li><strong>Equation Balancer:</strong> Uses matrix algebra to balance complex chemical reactions instantly, a lifesaver for high school and college chemistry students.</li>
                        <li><strong>Molar Mass Calculator:</strong> Parses chemical formulas (e.g., C6H12O6) to compute exact molecular weights based on standard atomic masses.</li>
                    </ul>

                    <h2 id="biology" className="text-3xl font-bold text-white mt-10 mb-4">Biological Models and Genetic Solvers</h2>
                    <p>
                        Biology is increasingly becoming a data-driven science. We offer tools that visualize the microscopic and calculate the probabilistic.
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Punnett Square Solver:</strong> Predicts genotypic and phenotypic ratios for monohybrid crosses, essential for understanding Mendelian genetics.</li>
                        <li><strong>3D Models:</strong> Interactive WebGL models of Animal Cells, Plant Cells, and Human Anatomy allow for spatial understanding that 2D images cannot provide.</li>
                        <li><strong>Bacterial Databases:</strong> Quick reference guides for microbiology students.</li>
                    </ul>

                    <h2 id="math" className="text-3xl font-bold text-white mt-10 mb-4">Gamified Mathematics Learning</h2>
                    <p>
                        Learning is most effective when it is engaging. Our "Math Games" section turns drills into challenges.
                    </p>
                    <p>
                        <strong>Mental Math Challenge</strong> and <strong>Fraction Fighter</strong> use timed mechanics to build fluency. Gamification triggers dopamine release associated with achievement, making the repetitive practice of arithmetic operations (addition, subtraction, multiplication, division) addictive and fun rather than tedious. This is particularly effective for K-12 education.
                    </p>

                    <h2 id="faq" className="text-3xl font-bold text-white mt-10 mb-4">Frequently Asked Questions (FAQ)</h2>
                    
                    <div className="space-y-6">
                        <div className="bg-gray-800 p-6 rounded-lg">
                            <h3 className="font-bold text-lg text-indigo-300 mb-2">Is doodax.com free to use?</h3>
                            <p>Yes, all calculators, models, and games on doodax.com are completely free for students, teachers, and professionals. We believe in open access to educational tools.</p>
                        </div>
                        <div className="bg-gray-800 p-6 rounded-lg">
                            <h3 className="font-bold text-lg text-indigo-300 mb-2">Can I use the financial calculators for professional advice?</h3>
                            <p>While our calculators use standard financial formulas and are highly accurate, they are for estimation and educational purposes only. For major financial decisions, always consult a certified financial advisor.</p>
                        </div>
                        <div className="bg-gray-800 p-6 rounded-lg">
                            <h3 className="font-bold text-lg text-indigo-300 mb-2">Do I need to install software to view the 3D models?</h3>
                            <p>No. Our 3D models are built using WebGL technology, which runs directly in modern web browsers (Chrome, Firefox, Safari, Edge) without any plugins or downloads.</p>
                        </div>
                        <div className="bg-gray-800 p-6 rounded-lg">
                            <h3 className="font-bold text-lg text-indigo-300 mb-2">How accurate is the Chemistry Equation Balancer?</h3>
                            <p>The balancer uses a Gaussian elimination algorithm to solve the system of linear equations representing the reaction. It is mathematically precise for all standard chemical equations.</p>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-white mt-10 mb-4">Conclusion</h2>
                    <p>
                        <strong>doodax.com</strong> is more than just a collection of calculators; it is a comprehensive digital toolkit designed to foster curiosity and precision. By integrating advanced computation with user-friendly design, we aim to support the next generation of scientists, engineers, and financially literate citizens. Explore our hub today and accelerate your learning journey.
                    </p>
                </article>
            </div>
            
            {/* Gradient Fade Overlay for Collapsed State */}
            {!isArticleExpanded && (
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-900 to-transparent z-20 pointer-events-none"></div>
            )}

            {/* Toggle Button */}
            <div className="absolute bottom-4 left-0 w-full text-center z-30">
                <button 
                    onClick={() => setIsArticleExpanded(!isArticleExpanded)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-8 rounded-full shadow-lg transition-all transform hover:scale-105 flex items-center justify-center mx-auto"
                >
                    {isArticleExpanded ? (
                        <>Show Less <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg></>
                    ) : (
                        <>Read More <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg></>
                    )}
                </button>
            </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;