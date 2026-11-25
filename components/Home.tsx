import React from 'react';
import Hero from './Hero';
import Services from './Services';
import About from './About';
import Contact from './Contact';

const Home: React.FC = () => {
    return (
        <>
            <main>
                <Hero />


                {/* Trusted By Section */}
                <section className="py-12 border-y border-white/5 bg-black/50">
                    <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-around items-center gap-8 opacity-40 grayscale transition-all hover:grayscale-0">
                        <span className="text-xl font-black italic tracking-widest text-white">ORACLE</span>
                        <span className="text-xl font-bold tracking-tighter text-white">SQL Server</span>
                        <span className="text-xl font-bold text-white tracking-widest uppercase underline decoration-red-900 decoration-4">Asterisk</span>
                        <span className="text-xl font-extrabold text-white">CISCO</span>
                        <span className="text-xl font-mono font-bold text-white">LINUX</span>
                    </div>
                </section>

                <Services />
                <About />


                {/* AI Insight Highlight */}
                <section id="ai" className="py-24 bg-gradient-to-b from-transparent to-red-950/10">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="glass-card p-12 rounded-[3rem] border-red-500/20 grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                                    <span className="text-red-700">Generative AI</span> is already transforming IT management.
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    We don't just fix servers; we implement self-healing infrastructures and intelligent assistants that reduce operational response time by up to 40%.
                                </p>
                                <div className="flex gap-4">
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex-1 text-center">
                                        <div className="text-2xl mb-2">📉</div>
                                        <div className="text-white font-bold text-sm">-30% Costs</div>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 flex-1 text-center">
                                        <div className="text-2xl mb-2">🚀</div>
                                        <div className="text-white font-bold text-sm">+2x Speed</div>
                                    </div>
                                </div>
                            </div>
                            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
                                    className="w-full h-full object-cover"
                                    alt="Future of AI"
                                />
                                <div className="absolute inset-0 bg-red-900/10 mix-blend-color"></div>
                            </div>
                        </div>
                    </div>
                </section>

                <Contact />
            </main>
        </>
    );
};

export default Home;
