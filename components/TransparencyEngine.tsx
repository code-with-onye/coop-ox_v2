import React, { useState, useEffect } from 'react';
import { Transaction } from '../types';
import { CheckCircle2, RefreshCcw } from 'lucide-react';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'TX-9012', type: 'DEPOSIT', amount: 5000.00, user: 'Member #4421', date: '2 mins ago', status: 'VERIFIED' },
  { id: 'TX-9011', type: 'LOAN_DISBURSED', amount: 25000.00, user: 'Member #8821', date: '15 mins ago', status: 'VERIFIED' },
  { id: 'TX-9010', type: 'EXPENSE', amount: 120.50, user: 'Admin: Server Cost', date: '1 hour ago', status: 'VERIFIED' },
  { id: 'TX-9009', type: 'DEPOSIT', amount: 1500.00, user: 'Member #1029', date: '2 hours ago', status: 'VERIFIED' },
  { id: 'TX-9008', type: 'WITHDRAWAL', amount: 200.00, user: 'Member #3392', date: '3 hours ago', status: 'VERIFIED' },
];

export const TransparencyEngine: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);

  // Simulate live feed
  useEffect(() => {
    const interval = setInterval(() => {
        const newTx: Transaction = {
            id: `TX-${Math.floor(Math.random() * 10000)}`,
            type: 'DEPOSIT',
            amount: Math.floor(Math.random() * 1000),
            user: `Member #${Math.floor(Math.random() * 9000) + 1000}`,
            date: 'Just now',
            status: 'VERIFIED'
        };
        setTransactions(prev => [newTx, ...prev.slice(0, 4)]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for the "Wipe Away" effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.4 }
    );
    const element = document.getElementById('transparency-section');
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="transparency-section" className="relative py-32 bg-slate-900 overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.1 }}></div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Text */}
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <div className="flex items-center space-x-2 text-trust-500 mb-6">
                    <RefreshCcw className="w-5 h-5 animate-spin" style={{ animationDuration: '3s' }} />
                    <span className="font-mono text-sm tracking-widest uppercase">Live Consensus</span>
                </div>
                <h2 className="text-5xl font-display font-bold text-white mb-6">
                    The Open Ledger.
                    <br />
                    <span className="text-slate-400">Nothing Hidden.</span>
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                    Traditional finance is a black box. Coopox is a glass vault. 
                    Every naira deposited, every loan approved, and every expense logged 
                    is cryptographically verifiable by any member, instantly.
                </p>

                <div className="space-y-4">
                    {['Cryptographically Secured', 'Real-time Auditing', 'Immutable History'].map((item, i) => (
                        <div key={i} className="flex items-center space-x-3 text-white/80">
                            <CheckCircle2 className="w-5 h-5 text-trust-500" />
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: Tablet UI */}
            <div className="relative group perspective-1000">
                {/* The Fog Layer - wipes away on scroll */}
                <div 
                    className={`absolute inset-0 bg-slate-800/90 backdrop-blur-md z-20 flex items-center justify-center transition-all duration-1000 ease-in-out ${isVisible ? 'opacity-0 pointer-events-none scale-110' : 'opacity-100'}`}
                >
                    <div className="text-center">
                        <p className="text-slate-400 text-sm tracking-widest uppercase mb-2">Restricted View</p>
                        <p className="text-white font-bold">Scroll to Decrypt</p>
                    </div>
                </div>

                {/* The Tablet Device */}
                <div className="bg-slate-800 rounded-3xl p-3 border border-slate-700 shadow-2xl transform transition-transform duration-500 hover:rotate-y-2 hover:rotate-x-2">
                    <div className="bg-white rounded-2xl overflow-hidden min-h-[500px] flex flex-col">
                        {/* Tablet Header */}
                        <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center">
                            <div className="flex space-x-2">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <div className="text-xs font-mono text-slate-400">coopox_ledger_v1.0.exe</div>
                        </div>

                        {/* Tablet Content (Ledger) */}
                        <div className="flex-1 p-0 overflow-hidden bg-white">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="p-4 font-medium">Tx ID</th>
                                        <th className="p-4 font-medium">Type</th>
                                        <th className="p-4 font-medium">Amount</th>
                                        <th className="p-4 font-medium">User</th>
                                        <th className="p-4 font-medium text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {transactions.map((tx) => (
                                        <tr key={tx.id} className="animate-slide-up hover:bg-blue-50/50 transition-colors">
                                            <td className="p-4 font-mono text-slate-400 text-xs">{tx.id}</td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                                                    ${tx.type === 'DEPOSIT' ? 'bg-green-100 text-green-700' : 
                                                      tx.type === 'WITHDRAWAL' ? 'bg-red-100 text-red-700' :
                                                      tx.type === 'LOAN_DISBURSED' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}
                                                `}>
                                                    {tx.type.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="p-4 font-bold text-slate-800">
                                                {tx.type === 'WITHDRAWAL' || tx.type === 'EXPENSE' ? '-' : '+'}
                                                ₦{tx.amount.toLocaleString()}
                                            </td>
                                            <td className="p-4 text-slate-600">{tx.user}</td>
                                            <td className="p-4 text-right">
                                                <div className="inline-flex items-center space-x-1 text-trust-500">
                                                    <CheckCircle2 className="w-3 h-3" />
                                                    <span className="text-xs font-bold">Verified</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* Footer of Tablet */}
                        <div className="bg-slate-50 p-3 text-center border-t border-slate-100">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wider">End of block 89210 • Synced</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};