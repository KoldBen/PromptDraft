import React, { useState } from 'react';
import Navbar from './components/Navbar';
import URLInputHero from './components/URLInputHero';
import AnalysisProgressCard from './components/AnalysisProgressCard';
import ResultsDashboard from './components/ResultsDashboard';
import { mockAnalyses } from './data/mockData';
import { AnimatePresence, motion } from 'framer-motion';

type PageStatus = 'input' | 'processing' | 'outcome';

function App() {
  const [status, setStatus] = useState<PageStatus>('input');

  const handleStart = (url: string) => {
    setStatus('processing');
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/10 selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {status === 'input' && (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <URLInputHero onAnalyze={handleStart} />
            </motion.div>
          )}

          {status === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <AnalysisProgressCard onComplete={() => setStatus('outcome')} />
            </motion.div>
          )}

          {status === 'outcome' && (
            <motion.div
              key="outcome"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <ResultsDashboard data={mockAnalyses[0]} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Aesthetic Accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}

export default App;
