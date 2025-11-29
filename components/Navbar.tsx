import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-civic-500 rounded-lg flex items-center justify-center text-white font-bold font-display text-xl">
                C
            </div>
            <span className={`text-2xl font-display font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>
                COOPOX
            </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
            {['Philosophy', 'Services', 'Ledger', 'Governance'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-sm font-medium text-slate-600 hover:text-civic-500 transition-colors"
                >
                    {item}
                </a>
            ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
            <button className="px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition-colors">
                Member Login
            </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
            {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 md:hidden shadow-xl flex flex-col gap-4">
             {['Philosophy', 'Services', 'Ledger', 'Governance'].map((item) => (
                <a key={item} href="#" className="text-lg font-medium text-slate-900">
                    {item}
                </a>
            ))}
            <button className="w-full py-3 bg-civic-500 text-white font-bold rounded-lg mt-4">
                Member Login
            </button>
        </div>
      )}
    </nav>
  );
};