import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Philosophy } from './components/Philosophy';
import { Services } from './components/Services';
import { NetworkGraph } from './components/NetworkGraph';
import { TransparencyEngine } from './components/TransparencyEngine';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-civic-100 selection:text-civic-900">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <NetworkGraph />
        <TransparencyEngine />
      </main>
      <Footer />
    </div>
  );
}

export default App;