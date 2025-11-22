
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick, cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  // Determine text color based on state
  const navClasses = (scrolled || mobileMenuOpen) 
    ? 'bg-[#0F1115]/90 backdrop-blur-md py-4 shadow-lg border-b border-gray-800' 
    : 'bg-transparent py-8';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${navClasses}`}
      >
        <div className="max-w-[1800px] mx-auto px-8 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, ''); 
            }}
            className="group flex items-center gap-3 z-50 relative"
          >
            {/* Custom SVG Logo based on Build Doctors Brand */}
            <div className="relative h-12 w-12 md:h-14 md:w-14 flex-shrink-0">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    {/* B Letter */}
                    <path d="M20 20 H 45 C 55 20 60 25 60 35 C 60 42 55 45 50 45 C 55 45 60 48 60 55 C 60 65 55 70 45 70 H 20 V 20 Z" stroke="white" strokeWidth="6" />
                    {/* D Letter Overlap */}
                    <path d="M40 15 H 60 C 80 15 90 30 90 50 C 90 70 80 85 60 85 H 40" stroke="#06B6D4" strokeWidth="6" strokeOpacity="0.5" />
                    {/* Pulse Line */}
                    <path d="M10 50 H 30 L 40 30 L 50 70 L 60 50 H 95" stroke="#06B6D4" strokeWidth="3" className="pulse-glow" />
                    {/* Roof Cap */}
                    <path d="M15 20 L 50 5 L 85 20" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </svg>
            </div>
            <div className="flex flex-col justify-center">
                <span className="font-serif text-2xl md:text-3xl text-white leading-none tracking-tight">BUILD DOCTORS</span>
                <span className="text-[0.6rem] md:text-[0.7rem] font-bold text-[#06B6D4] tracking-[0.3em] uppercase leading-none mt-1">Roofing & Restoration</span>
            </div>
          </a>
          
          {/* Center Links - Desktop */}
          <div className={`hidden md:flex items-center gap-12 text-sm font-bold tracking-widest uppercase text-gray-300`}>
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-[#06B6D4] transition-colors">Services</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#06B6D4] transition-colors">Diagnosis</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#06B6D4] transition-colors">Insights</a>
          </div>

          {/* Right Actions */}
          <div className={`flex items-center gap-6 z-50 relative`}>
            <button 
              onClick={() => {
                 const contact = document.getElementById('about');
                 if(contact) contact.scrollIntoView({behavior: 'smooth'});
              }}
              className="hidden sm:block px-6 py-2 bg-[#06B6D4] text-black font-bold text-sm uppercase tracking-widest hover:bg-white transition-colors"
            >
              Get Quote
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className={`block md:hidden focus:outline-none transition-colors duration-500 text-white`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                 </svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#0F1115] z-40 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-8 text-2xl font-serif font-bold text-white">
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-[#06B6D4] transition-colors">Services</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#06B6D4] transition-colors">Why Us</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#06B6D4] transition-colors">Tips</a>
            <button 
                onClick={() => {
                    setMobileMenuOpen(false);
                    document.getElementById('about')?.scrollIntoView({behavior: 'smooth'});
                }} 
                className="text-[#06B6D4] uppercase tracking-widest font-sans mt-8 border border-[#06B6D4] px-8 py-3"
            >
                Get Estimation
            </button>
          </div>
      </div>
    </>
  );
};

export default Navbar;
