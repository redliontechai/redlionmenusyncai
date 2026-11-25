
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 bg-black rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
          <div className="p-12 lg:p-16 flex flex-col justify-between space-y-12">


            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">Let's talk about your next step.</h2>
              <p className="text-gray-400">
                Ready to modernize your infrastructure? Our team of experts is just a click away.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-700/20 rounded-xl flex items-center justify-center text-red-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Call Us</div>
                  <div className="text-white font-bold">(470) 296-1183</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-700/20 rounded-xl flex items-center justify-center text-red-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Us</div>
                  <div className="text-white font-bold">info@redlionai.com</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-700/20 rounded-xl flex items-center justify-center text-red-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Visit Us</div>
                  <div className="text-white font-bold text-sm">First St. Atlanta GA 30344</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-800 p-12 lg:p-16 flex flex-col justify-center">
            <form className="space-y-6" action="https://formspree.io/f/mdaknwaw" method="POST">
              <div>
                <label className="block text-sm font-bold text-white uppercase tracking-widest mb-2">Full Name</label>
                <input type="text" name="name" className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/20 transition-all font-medium" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-white uppercase tracking-widest mb-2">Corporate Email</label>
                <input type="email" name="email" className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/20 transition-all font-medium" placeholder="john@company.com" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-white uppercase tracking-widest mb-2">Message</label>
                <textarea rows={4} name="message" className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-white placeholder:text-white/40 focus:outline-none focus:bg-white/20 transition-all resize-none font-medium" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-black text-white font-bold rounded-xl hover:bg-white hover:text-black transition-all shadow-2xl tracking-widest uppercase">
                Send Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
