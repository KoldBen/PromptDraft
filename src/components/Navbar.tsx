import React from 'react';
import { Layout } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-10 px-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-white/5 rounded flex items-center justify-center border border-white/10 group cursor-pointer hover:bg-white/10 transition-all">
            <Layout className="w-3 h-3 text-white/20 group-hover:text-white transition-colors" />
          </div>
        </div>
        
        {/* Navigation links removed for minimalist focus */}
      </div>
    </nav>
  );
};

export default Navbar;
