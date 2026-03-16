import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface AnalysisProgressCardProps {
  onComplete: () => void;
}

const AnalysisProgressCard: React.FC<AnalysisProgressCardProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + 1.5;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 space-y-12">
      <div className="text-[11px] font-bold text-white/20 uppercase tracking-[0.5em] animate-pulse">
        Deconstructing Structure
      </div>
      
      <div className="w-full max-w-lg h-[1px] bg-white/5 relative overflow-hidden">
        <motion.div 
          className="absolute inset-y-0 left-0 bg-white"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex gap-16 text-[10px] font-medium text-white/10 uppercase tracking-[0.2em]">
         <span className={progress > 20 ? 'text-white' : ''}>Nodes</span>
         <span className={progress > 50 ? 'text-white' : ''}>Styling</span>
         <span className={progress > 80 ? 'text-white' : ''}>Logic</span>
      </div>
    </div>
  );
};

export default AnalysisProgressCard;
