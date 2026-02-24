/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import AIEcosystem from './components/AIEcosystem';
import LibyaAI from './components/LibyaAI';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-50 font-cairo selection:bg-electric-500/30">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <AIEcosystem />
        <LibyaAI />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
