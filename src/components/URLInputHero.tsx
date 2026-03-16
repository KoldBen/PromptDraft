import React, { useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

interface URLInputHeroProps {
  onAnalyze: (url: string) => void;
}

const URLInputHero: React.FC<URLInputHeroProps> = ({ onAnalyze }) => {
  const [url, setUrl] = useState('');

  return (
    <section className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h1 className="text-6xl md:text-8xl font-bold font-outfit mb-10 tracking-tight text-white leading-tight">
          Reverse engineering <br className="hidden md:block" />
          <span className="text-white/30 italic">websites.</span>
        </h1>
        
        <p className="text-xl text-white/40 max-w-xl mx-auto mb-16 font-medium leading-relaxed">
          Paste a URL and extract the design system, structure, and layout into a detailed AI builder prompt.
        </p>
        
        <div className="max-w-xl mx-auto relative group">
          <div className="absolute -bottom-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="relative flex items-center gap-4 py-4 border-b border-white/5 focus-within:border-white/20 transition-all group-hover:border-white/10">
            <Globe className="w-5 h-5 text-white/20 group-hover:text-white/40 transition-colors" />
            <input 
              type="text" 
              placeholder="Enter website URL..."
              className="flex-1 bg-transparent border-none outline-none text-xl text-white placeholder:text-white/20"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onAnalyze(url)}
            />
            <button 
              onClick={() => onAnalyze(url)}
              className="p-3 text-white/30 hover:text-white transition-all transform hover:translate-x-1"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        
      </motion.div>
    </section>
  );
};

export default URLInputHero;
