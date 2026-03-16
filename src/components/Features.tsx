import React from 'react';
import { Layout, Palette, Code, Layers, MessageSquare, Zap } from 'lucide-react';

const Features = () => {
  const items = [
    {
      icon: <Layers className="w-6 h-6 text-indigo-400" />,
      title: "Structure Analysis",
      description: "We detect layout hierarchy, sticky navbars, grids, and hero sections perfectly."
    },
    {
      icon: <Palette className="w-6 h-6 text-cyan-400" />,
      title: "Design System Mapping",
      description: "Extract color palettes, typography, spacing, and button styles with precision."
    },
    {
      icon: <Code className="w-6 h-6 text-emerald-400" />,
      title: "Builder-Ready Prompts",
      description: "Optimized outputs for Lovable, Bolt, v0, Replit, and clean React + Tailwind code."
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">How it Works</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Three simple steps from inspiration to implementation.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="glass-card p-10 rounded-3xl group hover:border-indigo-500/30 transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
