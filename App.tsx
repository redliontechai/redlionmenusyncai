import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import PrivacyPolicy from './components/PrivacyPolicy';
import AIChatBot from './components/AIChatBot';
import { RedLionLogoFull } from './components/RedLionLogo';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505] selection:bg-red-600/50">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>

        <footer className="py-12 bg-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
            <div className="flex flex-col items-center justify-center gap-3">
              <img
                src="/logo_red_lion.png"
                alt="RED LION AI Emblem"
                className="h-[64px] w-auto object-contain hover:scale-105 transition-transform duration-300 filter drop-shadow-[0_4px_10px_rgba(239,68,68,0.15)]"
              />
              <img
                src="/logo_name.png"
                alt="RED LION TECH SOLUTIONS, LLC"
                className="h-[32px] w-auto object-contain opacity-75 hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 text-sm text-gray-500 font-medium">
              <a
                href="https://wa.me/14702961183"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white bg-[#25D366]/10 hover:bg-[#25D366]/20 px-4.5 py-2 rounded-full border border-[#25D366]/30 shadow-lg shadow-[#25D366]/5 transition-all hover:scale-105"
              >
                <svg className="w-4 h-4 text-[#25D366] fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.016 14.07 1 11.999 1c-5.438 0-9.863 4.372-9.867 9.8-.002 1.73.456 3.419 1.33 4.927l-.988 3.6 3.692-.962zm10.74-5.32c-.279-.14-1.65-.81-1.904-.903-.255-.093-.44-.14-.626.14-.185.278-.718.902-.88 1.088-.162.186-.324.208-.603.069-.279-.14-1.18-.435-2.249-1.39-8.31-7.42-1.39-1.63-1.39-1.63a12.87 12.87 0 001.378-1.565c.088-.186.044-.349-.022-.489-.066-.14-.627-1.508-.86-2.064-.226-.543-.453-.47-.626-.479-.162-.008-.348-.01-.534-.01-.186 0-.488.07-.743.349-.255.279-.975.952-.975 2.324s1.002 2.693 1.14 2.878c.14.186 1.97 3.01 4.773 4.22.667.288 1.19.46 1.597.59.67.213 1.28.183 1.761.11.536-.08 1.65-.674 1.882-1.324.233-.65.233-1.206.162-1.323-.07-.117-.255-.186-.534-.326z"/>
                </svg>
                <span className="text-[#25D366] font-bold text-xs tracking-wider">WhatsApp: (470) 296-1183</span>
              </a>
              <a href="https://www.instagram.com/redliontechsolutions/" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">Instagram</a>
              <a href="https://www.facebook.com/people/Red-Lion-Ai/61591588109954/" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">Facebook</a>
              <Link to="/privacy-policy" className="hover:text-red-500 transition-colors">Privacy Policy</Link>
            </div>

            <div className="text-xs text-gray-600 font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} RED LION TECH SOLUTIONS, LLC. Atlanta, GA.
            </div>
          </div>
        </footer>

        <AIChatBot />
      </div>
    </Router>
  );
};

export default App;
