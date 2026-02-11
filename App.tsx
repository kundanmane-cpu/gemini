
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Results from './components/Results';
import About from './components/About';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import InquiryPage from './components/InquiryPage';
import ChatWidget from './components/ChatWidget';
import GrowthSimulator from './components/GrowthSimulator';
import StrategyPillars from './components/StrategyPillars';
import PackagesPage from './components/PackagesPage';
import AuditPage from './components/AuditPage';

type ViewState = 'landing' | 'packages' | 'inquiry' | 'audit';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [view, setView] = useState<ViewState>('landing');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    if (view === 'landing') {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      }, { threshold: 0.2 });

      document.querySelectorAll('section[id]').forEach((section) => {
        observer.observe(section);
      });

      return () => observer.disconnect();
    }
  }, [view]);

  const navigateToPackages = () => {
    setView('packages');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToInquiry = (planName?: string) => {
    setSelectedPlan(planName || null);
    setView('inquiry');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToAudit = () => {
    setView('audit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToLanding = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden relative font-['Inter']">
      {/* Global Futuristic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-purple-900/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 blur-[150px] rounded-full"></div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Navbar 
              activeSection={activeSection} 
              onInquiryClick={navigateToPackages}
              onAuditClick={navigateToAudit}
              onPackagesClick={navigateToPackages}
            />
            <main>
              <section id="home">
                <Hero onInquiryClick={navigateToPackages} />
              </section>
              <section id="services">
                <Services />
              </section>
              <section id="strategy">
                <StrategyPillars />
              </section>
              <section id="simulator">
                <GrowthSimulator />
              </section>
              <section id="process">
                <Process />
              </section>
              <section id="results">
                <Results />
              </section>
              <section id="about">
                <About />
              </section>
              <section id="faq">
                <FAQ />
              </section>
            </main>
            <Footer 
              onAuditClick={navigateToAudit}
              onPackagesClick={navigateToPackages}
            />
            <ChatWidget />
          </motion.div>
        )}

        {view === 'packages' && (
          <motion.div
            key="packages"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <PackagesPage 
              onBack={navigateToLanding}
              onPlanSelect={navigateToInquiry}
            />
          </motion.div>
        )}

        {view === 'audit' && (
          <motion.div
            key="audit"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <AuditPage onBack={navigateToLanding} />
          </motion.div>
        )}

        {view === 'inquiry' && (
          <motion.div
            key="inquiry"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <InquiryPage 
              onBack={navigateToPackages} 
              initialPlan={selectedPlan} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
