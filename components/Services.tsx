
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-red-700 text-sm font-bold uppercase tracking-[0.3em]">Services Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white">Integration for Your Business</h3>
          <p className="text-gray-400 text-lg">
            We combine decades of IT infrastructure experience with the latest AI capabilities to reduce costs and maximize performance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group glass-card p-8 rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-2 border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-red-700/20 text-red-500 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:bg-red-700 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{service.category}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 rounded-3xl bg-gradient-to-br from-red-900/20 to-black border border-red-500/20 text-center">
          <h4 className="text-2xl font-bold text-white mb-4">Need a Custom Implementation?</h4>
          <button onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })} className="inline-block px-10 py-4 bg-red-700 text-white font-bold rounded-xl hover:bg-red-800 transition-all">
            Free Consultation
          </button>
        </div>

      </div>
    </section>
  );
};

export default Services;
