import React, { useRef, useState, useEffect } from 'react';
import { GlassCard } from './ui/GlassCard';
import { PiggyBank, FileText, PieChart, ArrowRightLeft, UserCheck, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  { id: 1, title: 'Savings Contribution', description: 'Automated, transparent savings that grow with the community.', icon: 'PiggyBank' },
  { id: 2, title: 'Loan Management', description: 'Fair rates, instant visibility on approval status and terms.', icon: 'FileText' },
  { id: 3, title: 'Profit Sharing', description: 'Real-time calculation of your share in the cooperative surplus.', icon: 'PieChart' },
  { id: 4, title: 'Expense Tracking', description: 'See exactly where operating costs go. Every receipt, digitized.', icon: 'ArrowRightLeft' },
  { id: 5, title: 'Member Verification', description: 'Identity-assured participation. Trust starts with real people.', icon: 'UserCheck' },
];

const IconMap: Record<string, React.ElementType> = {
  PiggyBank, FileText, PieChart, ArrowRightLeft, UserCheck
};

export const Services: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger animation once
        }
      },
      { threshold: 0.15 } // Trigger when 15% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section ref={sectionRef} className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">The Money Flowline</h2>
          <p className="text-slate-600 max-w-lg">
            A linear transparent process for every financial action within the cooperative.
          </p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => scroll('left')} className="p-3 rounded-full border border-slate-200 hover:bg-white transition-colors">
              <ArrowRight className="w-5 h-5 rotate-180 text-slate-600" />
           </button>
           <button onClick={() => scroll('right')} className="p-3 rounded-full bg-civic-500 hover:bg-civic-600 text-white transition-colors">
              <ArrowRight className="w-5 h-5" />
           </button>
        </div>
      </div>

      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto no-scrollbar gap-8 px-6 lg:px-24 pb-12 snap-x snap-mandatory"
      >
        {services.map((service, index) => {
          const Icon = IconMap[service.icon];
          return (
            <div 
              key={service.id} 
              className={`min-w-[350px] snap-center transition-all duration-1000 ease-out
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
              `}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <GlassCard hoverEffect className="h-full bg-white border border-slate-100 relative group">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="text-8xl font-display font-bold text-civic-500">0{index + 1}</span>
                </div>
                
                <div className="h-14 w-14 rounded-2xl bg-civic-50 text-civic-500 flex items-center justify-center mb-8 group-hover:bg-civic-500 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-civic-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center text-sm font-semibold text-civic-500 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Explore Feature <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </GlassCard>
            </div>
          );
        })}
        {/* Padding end */}
        <div className="min-w-[100px]"></div>
      </div>
    </section>
  );
};