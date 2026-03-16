import React from 'react';
import { Layout, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-outfit">PromptDraft</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            Reverse engineer website structure and design systems into detailed AI prompts. Rebuild better, faster.
          </p>
          <div className="flex items-center gap-4">
            <Twitter className="w-5 h-5 text-slate-500 hover:text-indigo-400 cursor-pointer" />
            <Github className="w-5 h-5 text-slate-500 hover:text-indigo-400 cursor-pointer" />
            <Linkedin className="w-5 h-5 text-slate-500 hover:text-indigo-400 cursor-pointer" />
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Product</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Analysis Engine</a></li>
            <li><a href="#" className="hover:text-indigo-400">Prompt Library</a></li>
            <li><a href="#" className="hover:text-indigo-400">Builder Targets</a></li>
            <li><a href="#" className="hover:text-indigo-400">API Access</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Resources</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Documentation</a></li>
            <li><a href="#" className="hover:text-indigo-400">Design Systems</a></li>
            <li><a href="#" className="hover:text-indigo-400">Prompting Guide</a></li>
            <li><a href="#" className="hover:text-indigo-400">Success Stories</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6">Legal</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-indigo-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-400">Terms of Service</a></li>
            <li><a href="#" className="hover:text-indigo-400">Ethical Use</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-xs text-center md:text-left">
          © 2026 PromptDraft. Not affiliated with Lovable, Bolt, v0, or Replit.
        </p>
        <div className="flex items-center gap-6 text-xs text-slate-600">
          <p>PromptDraft is designed for inspiration and rebuilding layout systems.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
