import React, { useState } from 'react';
import { Copy, Terminal, Check, Layout, Palette, Zap, MousePointer2, ExternalLink } from 'lucide-react';
import { AnalysisResult } from '../data/mockData';
import { motion } from 'framer-motion';

interface ResultsDashboardProps {
  data: AnalysisResult;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto py-20 px-6 space-y-32"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-white/5 pb-10">
        <div className="space-y-4">
          <div className="text-[11px] font-bold text-white/30 uppercase tracking-[0.2em]">Analyzed Website</div>
          <h2 className="text-4xl md:text-5xl font-bold font-outfit text-white">{data.siteTitle}</h2>
          <div className="flex items-center gap-3 text-white/40 text-sm">
            <span>{data.url}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </div>
        </div>
        <div className="flex gap-4">
           {['SaaS', 'High-End', 'Modern'].map(tag => (
             <span key={tag} className="px-5 py-1.5 rounded-full border border-white/5 text-[11px] font-bold text-white/40 uppercase tracking-widest">{tag}</span>
           ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        {/* Structure & Layout */}
        <div className="space-y-12">
          <div className="space-y-6">
            <h3 className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em] flex items-center gap-2">
              <Layout className="w-4 h-4" /> Layout Structure
            </h3>
            <div className="space-y-6">
              {data.sections.map((section, idx) => (
                <div key={idx} className="group border-l border-white/10 pl-6 space-y-2 hover:border-white transition-colors">
                  <div className="text-[10px] font-bold text-white/30 uppercase">{section.type}</div>
                  <div className="text-lg font-bold text-white/90">{section.heading}</div>
                  <div className="text-sm text-white/40 transition-colors group-hover:text-white/60">{section.layout}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-10 border-t border-white/5">
            <h3 className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em] flex items-center gap-2">
              <Palette className="w-4 h-4" /> Design System
            </h3>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-3">
                  <div className="text-[10px] font-bold text-white/20 uppercase">Primary Palette</div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full border border-white/10" style={{ backgroundColor: data.designTokens.primary }} />
                    <div className="text-sm font-mono text-white/40">{data.designTokens.primary}</div>
                  </div>
               </div>
               <div className="space-y-3">
                  <div className="text-[10px] font-bold text-white/20 uppercase">Spacing Policy</div>
                  <div className="text-xl font-bold text-white/80">{data.designTokens.borderRadius} / {data.designTokens.buttonStyle}</div>
               </div>
            </div>
          </div>
        </div>

        {/* Prompt Section */}
        <div className="space-y-10">
          <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-bold text-white/40 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-indigo-400" /> AI Prompt
                </h3>
                <button 
                  onClick={() => copyToClipboard(data.generatedPrompt)}
                  className="text-white hover:text-indigo-400 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest transition-colors"
                >
                  {copied ? <Check className="w-3 h-3" /> : 'Copy Prompt'}
                </button>
             </div>
             <div className="relative">
                <div className="absolute top-0 bottom-0 left-0 w-px bg-indigo-500/20" />
                <div className="pl-8 py-4 text-sm font-mono text-white/60 leading-relaxed max-h-[600px] overflow-y-auto whitespace-pre-wrap selection:bg-indigo-500/20 border-r border-indigo-500/5">
                  {data.generatedPrompt}
                </div>
             </div>
          </div>
          
          <div className="p-8 border border-white/5 hover:border-white/10 transition-all space-y-4">
             <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.1em]">Implementation Insight</div>
             <p className="text-sm text-white/40 leading-relaxed italic">
               "{data.implementationNotes}"
             </p>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="pt-20 border-t border-white/5 flex justify-center">
         <button  
           onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
           className="text-[11px] font-bold text-white/20 uppercase tracking-[0.3em] hover:text-white transition-colors"
         >
           Analyze another site
         </button>
      </div>
    </motion.div>
  );
};

export default ResultsDashboard;
