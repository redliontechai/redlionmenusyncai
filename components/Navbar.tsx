
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { RedLionLogoFull } from './RedLionLogo';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (href: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogoClick = () => {
    if (location.pathname !== '/') {
      navigate('/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">


        <div className="flex items-center gap-3.5 cursor-pointer" onClick={handleLogoClick}>
          <img
            src="/logo_icon.png"
            alt="RED LION AI Emblem"
            className="h-[54px] w-auto object-contain hover:scale-105 transition-transform duration-300"
          />
          <div className="flex items-center gap-2">
            <div className="flex flex-col leading-none">
              <div className="flex items-center font-black tracking-tighter text-xl sm:text-2xl">
                <span className="text-red-600">RED</span>
                <span className="text-white ml-1">LION</span>
              </div>
              <span className="text-[7.5px] font-bold tracking-[0.25em] text-gray-500 uppercase mt-0.5">
                TECH SOLUTIONS
              </span>
            </div>
            <span className="px-2 py-0.5 bg-red-600/10 border border-red-500/30 rounded-md text-[9px] font-black text-red-500 tracking-wider shadow-lg shadow-red-950/40 animate-pulse">
              AI
            </span>
          </div>
        </div>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavigation(item.href)}
              className="text-sm font-semibold text-gray-300 hover:text-white transition-colors tracking-wide bg-transparent border-none cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavigation('#contacto')}
            className="px-6 py-2.5 bg-red-700 hover:bg-red-800 text-white text-sm font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-900/40 border border-red-500/30 cursor-pointer"
          >
            CONTACT US
          </button>
        </div>


        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 border-b border-white/10 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavigation(item.href)}
              className="text-lg font-medium text-gray-300 hover:text-white text-left"
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => handleNavigation('#contacto')}
            className="w-full text-center px-5 py-3 bg-red-700 hover:bg-red-800 text-white font-bold rounded-xl"
          >
            CONTACT US
          </button>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
