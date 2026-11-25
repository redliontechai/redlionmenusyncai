
import React from 'react';
import { RedLionLogoIcon } from './RedLionLogo';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <img
          src="https://picsum.photos/id/180/1920/1080?grayscale"
          alt="Abstract Tech"
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
      </div>



      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-red-500 tracking-wider uppercase">
            <span className="flex h-2 w-2 rounded-full bg-red-700 animate-pulse"></span>
            RED LION AI
          </div>

          <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight tracking-tighter">
            Maximum <span className="gradient-text">Efficiency.</span> <br />
            Intelligent <span className="gradient-text">Operations.</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            We transform your critical IT infrastructure into a robust, high-performance innovation engine driven by Artificial Intelligence.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-red-700 hover:bg-red-800 text-white font-bold rounded-xl transition-all shadow-xl shadow-red-900/20 hover:-translate-y-1"
            >
              Our Services
            </button>
            <button
              onClick={() => document.querySelector('#nosotros')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 transition-all backdrop-blur-sm"
            >
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold text-white">15+</div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Years Exp.</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">500+</div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Systems Migrated</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">99.9%</div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Uptime Guaranteed</div>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="relative group">
            {/* Glowing Red Backlight Aura */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-red-600 to-transparent rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            
            {/* Curved Glass Container for Logo */}
            <div className="relative glass-card p-8 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 flex items-center justify-center bg-[#070708]/80 min-h-[500px]">
              <img
                src="/logo_red_lion.png"
                alt="RED LION AI Official Logo"
                className="rounded-3xl w-[85%] h-auto object-contain hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_20px_50px_rgba(239,68,68,0.25)]"
              />
              
              {/* Overlay CEO Quote Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-black/85 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-xs font-medium italic text-gray-300">
                  "Together, we make complex IT operations simple. Our mission is to modernize your business with high competitiveness and continuous innovation."
                </p>
                <p className="mt-3 text-[10px] font-bold text-red-500 uppercase tracking-widest">— Julio Torres, CEO</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
