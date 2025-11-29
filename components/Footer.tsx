import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-civic-500 text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        
        {/* Main CTA Area */}
        <div className="border-b border-white/20 pb-20 mb-12 text-center lg:text-left">
          <h2 className="text-5xl lg:text-8xl font-display font-bold mb-8 leading-tight">
            Build Trust. <br />
            Build Wealth. <br />
            <span className="text-civic-900/50">Build Together.</span>
          </h2>
          
          <div className="flex flex-col lg:flex-row gap-8 items-center mt-12">
            <button className="group relative px-10 py-5 bg-white text-civic-600 rounded-full font-bold text-xl overflow-hidden transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10 flex items-center">
                    Start Your Membership 
                    <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </span>
            </button>
            <p className="text-white/80 max-w-sm text-sm">
                Join 4,000+ members already building the future of transparent finance.
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 text-sm">
            {[
                { head: 'Platform', links: ['Services', 'Transparency', 'Security', 'API'] },
                { head: 'Governance', links: ['Constitution', 'Voting', 'Proposals', 'Audit Reports'] },
                { head: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
                { head: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'] },
            ].map((col, i) => (
                <div key={i}>
                    <h4 className="font-bold mb-4 opacity-100">{col.head}</h4>
                    <ul className="space-y-2">
                        {col.links.map(l => (
                            <li key={l}><a href="#" className="opacity-70 hover:opacity-100 transition-opacity">{l}</a></li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center opacity-60 text-xs">
            <p>&copy; 2024 Coopox Cooperative Society. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
                <span>Twitter</span>
                <span>LinkedIn</span>
                <span>Instagram</span>
            </div>
        </div>
      </div>
    </footer>
  );
};