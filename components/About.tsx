
import React from 'react';
import { RedLionLogoIcon } from './RedLionLogo';

const About: React.FC = () => {

  const values = [
    { title: 'Garantía', desc: 'Satisfacer las expectativas a través de una atención personalizada.' },
    { title: 'Innovación', desc: 'Basada en la generación constante de ideas y soluciones.' },
    { title: 'Puntualidad', desc: 'Entregar servicios justo a tiempo como nuestro mayor compromiso.' },
  ];

  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-700/30 blur-[80px]"></div>
          <div className="relative glass-card rounded-3xl overflow-hidden border-red-500/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800"
              alt="Office"
              className="w-full aspect-[4/5] object-cover opacity-80"
            />
          </div>
          {/* Logo Badge */}
          <div className="absolute -bottom-6 -right-6 w-44 h-44 bg-[#050505]/95 backdrop-blur-md rounded-3xl flex items-center justify-center p-4 shadow-2xl border border-white/10 rotate-3">
            <img
              src="/logo_red_lion.png"
              alt="RED LION AI Emblem"
              className="w-[90%] h-auto object-contain filter drop-shadow-[0_10px_20px_rgba(239,68,68,0.2)]"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-red-700 text-sm font-bold uppercase tracking-[0.3em]">Who We Are</h2>
            <h3 className="text-4xl font-extrabold text-white">RED LION AI</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              We are a leading tech-consulting firm in the Information Technology market, operating commercially as <span className="text-white font-bold">RED LION AI</span>. Founded as <span className="text-red-500 font-semibold">RED LION TECH SOLUTIONS, LLC</span>, we deliver highly skilled, elite engineering expertise in high-complexity IT infrastructure, security, and next-generation AI integrations.
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 glass-card rounded-2xl border-white/5">
              <h4 className="text-red-700 font-bold mb-2 uppercase tracking-widest text-xs">Mission</h4>
              <p className="text-gray-300">
                To provide elite technological consulting and implementation, optimizing enterprise efficiency through cutting-edge automation, security-first architectures, and continuous innovation.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h5 className="text-white font-bold mb-1 text-sm">Guarantee</h5>
                <p className="text-xs text-gray-500 leading-tight">Meeting and exceeding expectations through dedicated, personalized attention.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h5 className="text-white font-bold mb-1 text-sm">Innovation</h5>
                <p className="text-xs text-gray-500 leading-tight">Driven by the constant, proactive generation of high-impact tech solutions.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h5 className="text-white font-bold mb-1 text-sm">Punctuality</h5>
                <p className="text-xs text-gray-500 leading-tight">Delivering services Just In Time as our core commitment to operational excellence.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
};

export default About;
