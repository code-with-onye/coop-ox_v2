import React, { useEffect, useRef, useState } from 'react';
import { Eye, Lock, Scale } from 'lucide-react';

export const Philosophy: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left: Headline */}
          <div className={`transition-all duration-1000 ${isVisible ? 'blur-0 opacity-100' : 'blur-sm opacity-50'}`}>
            <h2 className="text-6xl font-display font-bold text-slate-900 leading-tight mb-8">
              Radical <br />
              <span className="text-civic-500">Transparency</span> <br />
              Is Our Currency.
            </h2>
            <div className="h-1 w-24 bg-civic-500"></div>
          </div>

          {/* Right: Content */}
          <div className="space-y-12">
            <p className="text-xl text-slate-600 leading-relaxed font-light">
              We believe trust isn't claimed; it's proven. Coopox replaces opaque banking practices with a system where every member can verify the health of the collective in real-time.
            </p>

            <div className="grid gap-8">
              {[
                { icon: Eye, title: 'Total Visibility', desc: 'Real-time dashboard access for all members.' },
                { icon: Scale, title: 'Fair Governance', desc: 'One member, one vote. Decisions made together.' },
                { icon: Lock, title: 'Secure Vaults', desc: 'Institutional-grade security for collective assets.' }
              ].map((item, index) => (
                 <div 
                    key={index}
                    className={`flex gap-4 items-start transition-all duration-700 delay-${index * 200} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                 >
                    <div className="p-3 bg-slate-50 rounded-lg text-civic-500">
                        <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                        <p className="text-slate-500">{item.desc}</p>
                    </div>
                 </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};