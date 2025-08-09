import React from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <header className="fixed top-0 w-full z-50 glass-effect border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg flex items-center justify-center glow-box animate-scale-pulse">
                <span className="text-white font-bold">D</span>
              </div>
            </div>
            <span className="ml-3 text-white font-semibold text-lg">Dimension</span>
          </div>
          
          <nav className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Product</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Company</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Blog</a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">Changelog</a>
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 glow-box">
                Join waitlist
              </button>
            </div>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-effect-strong border-t border-slate-800/50">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <a href="#" className="block text-slate-300 hover:text-white py-2">Product</a>
            <a href="#" className="block text-slate-300 hover:text-white py-2">Company</a>
            <a href="#" className="block text-slate-300 hover:text-white py-2">Blog</a>
            <a href="#" className="block text-slate-300 hover:text-white py-2">Changelog</a>
            <button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all glow-box">
              Join waitlist
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;