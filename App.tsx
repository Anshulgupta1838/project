
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import AIStrategyTool from './components/AIStrategyTool';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* Brand Logos Placeholder */}
        <section className="py-12 border-y border-white/5 bg-[#08080a]">
          <div className="container mx-auto px-6 overflow-hidden">
            <p className="text-center text-gray-500 text-sm font-bold uppercase tracking-[0.3em] mb-10">Trusted By 500+ Innovative Brands</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all">
                {['Nike', 'Starbucks', 'Pepsi', 'RedBull', 'Canon'].map(brand => (
                    <span key={brand} className="text-3xl font-black font-heading">{brand}</span>
                ))}
            </div>
          </div>
        </section>

        <Services />
        
        <AIStrategyTool />
        
        <Portfolio />

        {/* Stats Section */}
        <section className="py-20 bg-indigo-600">
            <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
                {[
                    { val: '150+', label: 'Clients Worldwide' },
                    { val: '50M+', label: 'Content Views' },
                    { val: '20+', label: 'Awards Won' },
                    { val: '99%', label: 'Retention Rate' }
                ].map((stat, i) => (
                    <div key={i} className="text-center">
                        <div className="text-5xl md:text-6xl font-black font-heading mb-2">{stat.val}</div>
                        <div className="text-indigo-100 font-medium uppercase tracking-widest text-sm">{stat.label}</div>
                    </div>
                ))}
            </div>
        </section>

        <Contact />
      </main>

      <footer className="py-12 bg-[#050507] border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-bg rounded flex items-center justify-center font-bold">B</div>
                <span className="text-xl font-bold font-heading">Broz<span className="gradient-text">Media</span></span>
            </div>
            
            <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} BrozMedia Solutions. All rights reserved. 
            </p>

            <div className="flex space-x-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
