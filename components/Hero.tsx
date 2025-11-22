/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      // Manual scroll calculation to account for fixed header
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError in restricted environments
      }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#0F1115]">
      
      {/* Background Image - Construction/Roofing */}
      <div className="absolute inset-0 w-full h-full">
        <img 
            src="https://images.unsplash.com/photo-1631048985134-89d18c665472?auto=format&fit=crop&q=80&w=2000" 
            alt="Roofer working at sunset" 
            className="w-full h-full object-cover grayscale contrast-[1.1] brightness-[0.5]"
        />
        {/* Overlay for Text Readability and Brand Tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1115] via-[#0F1115]/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-start px-6 md:px-12 lg:px-24">
        <div className="animate-fade-in-up w-full max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-12 bg-[#06B6D4]"></div>
            <span className="block text-sm font-bold uppercase tracking-[0.2em] text-[#06B6D4]">
              Roofing & Restoration
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-white tracking-tighter mb-8 leading-[0.9]">
            THE CURE FOR <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">YOUR HOME.</span>
          </h1>
          
          <p className="max-w-lg text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-12 border-l-2 border-gray-700 pl-6">
            Precision diagnosis. Expert treatment. Lifetime recovery.<br/>
            We restore the structural integrity of your property with military-grade materials and surgical precision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
              <a 
                href="#products" 
                onClick={(e) => handleNavClick(e, 'products')}
                className="px-10 py-4 bg-[#06B6D4] text-[#0F1115] font-bold uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] text-center"
              >
                Our Services
              </a>
              <button 
                onClick={() => document.getElementById('assistant-trigger')?.click()}
                className="px-10 py-4 border border-gray-600 text-white font-bold uppercase tracking-widest hover:border-[#06B6D4] hover:text-[#06B6D4] transition-all duration-300 text-center"
              >
                Consult a Specialist
              </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 right-12 animate-bounce text-gray-500 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest writing-vertical-rl">Scroll</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;