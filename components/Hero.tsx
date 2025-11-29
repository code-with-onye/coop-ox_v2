import React, { useEffect, useState } from 'react';
import { GlassCard } from './ui/GlassCard';
import { ShieldCheck, TrendingUp, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-civic-500/10 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-trust-500/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left: Content */}
        <div className="space-y-8 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-civic-50 border border-civic-100 text-civic-600 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-civic-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-civic-500"></span>
            </span>
            <span>Live Audit System Active</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 leading-[1.1] tracking-tight">
            Coopox. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-civic-500 to-civic-600">
              Where Every Member Sees Everything.
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            Reimagining cooperative finance as a crystal-clear, community-driven ecosystem. 
            The Digital Glass Vault where your money is visible, traceable, and fair.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-civic-500 hover:bg-civic-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-civic-500/20 flex items-center gap-2 group">
              Join the Cooperative
              <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-medium transition-all">
              View Public Ledger
            </button>
          </div>
        </div>

        {/* Right: Floating Dashboard Visualization */}
        <div className="relative h-[600px] hidden lg:block perspective-1000">
          {/* Main Dashboard Card */}
          <div 
            className="absolute inset-0 transition-transform duration-200 ease-out"
            style={{ transform: `translateY(${offset * -0.1}px) rotateX(5deg) rotateY(-5deg)` }}
          >
            <GlassCard className="w-full h-full flex flex-col justify-between border-white/60">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-slate-500 text-sm uppercase tracking-wider font-semibold">Total Community Assets</h3>
                  <div className="text-4xl font-display font-bold text-slate-900 mt-2">₦24,592,040.00</div>
                </div>
                <div className="h-12 w-12 rounded-full bg-trust-500/10 flex items-center justify-center text-trust-500">
                  <ShieldCheck className="w-6 h-6" />
                </div>
              </div>

              {/* Mock Graph Area */}
              <div className="flex-1 bg-gradient-to-b from-transparent to-civic-50/50 rounded-xl border border-dashed border-civic-100 relative overflow-hidden p-6">
                 <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-civic-500/10 to-transparent flex items-end justify-around px-4 pb-4">
                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                      <div key={i} className="w-8 bg-civic-500/20 rounded-t-sm backdrop-blur-sm transition-all duration-1000" style={{ height: `${h}%` }}></div>
                    ))}
                 </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                 {[
                   { label: 'Members', val: '4,281', icon: Users },
                   { label: 'Loans Active', val: '892', icon: TrendingUp },
                   { label: 'Reserves', val: '98%', icon: ShieldCheck },
                 ].map((stat, i) => (
                   <div key={i} className="bg-white/50 rounded-lg p-4 border border-white/60">
                     <stat.icon className="w-5 h-5 text-civic-500 mb-2" />
                     <div className="text-2xl font-bold text-slate-800">{stat.val}</div>
                     <div className="text-xs text-slate-500 font-medium uppercase">{stat.label}</div>
                   </div>
                 ))}
              </div>
            </GlassCard>
          </div>

          {/* Floating Elements behind/around */}
          <div className="absolute -top-10 -right-10 w-48 animate-float" style={{ animationDelay: '0s' }}>
             <GlassCard className="bg-white/80 backdrop-blur-xl">
                <div className="text-xs text-slate-500 mb-1">Incoming Deposit</div>
                <div className="text-lg font-bold text-trust-500">+₦1,250.00</div>
                <div className="text-[10px] text-slate-400 mt-2">Just now • Member #8291</div>
             </GlassCard>
          </div>
          
          <div className="absolute top-1/2 -left-16 w-56 animate-float" style={{ animationDelay: '2s' }}>
             <GlassCard className="bg-white/80 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                   <div className="h-8 w-8 rounded-full bg-civic-500 flex items-center justify-center text-white text-xs font-bold">V</div>
                   <div>
                     <div className="text-xs text-slate-500">Vote Passed</div>
                     <div className="text-sm font-bold text-slate-800">Q3 Dividend Alloc.</div>
                   </div>
                </div>
             </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};