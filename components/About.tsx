/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#0F1115] text-white border-t border-gray-900">
      
      {/* Introduction / Story */}
      <div className="py-24 px-6 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-16 md:gap-32">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-6xl font-serif text-white leading-none uppercase">
            Not just contractors. <br/> <span className="text-[#06B6D4]">Specialists.</span>
          </h2>
        </div>
        <div className="md:w-2/3 max-w-2xl">
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-8">
            Most roofers guess. We diagnose. Build Doctors was founded on the principle that your home is a complex system that requires surgical attention, not band-aid fixes.
          </p>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-8">
            From storm damage pathology to the anatomy of proper ventilation, we approach every project with the rigour of a medical procedure. We don't leave until the patient is stable, secure, and structurally sound.
          </p>
          <div className="w-full h-[400px] bg-gray-800 mt-12 relative overflow-hidden group">
            <img 
                src="https://images.unsplash.com/photo-1535732820275-9e990e97e369?auto=format&fit=crop&q=80&w=1200" 
                alt="Architectural Blueprints" 
                className="w-full h-full object-cover opacity-50 mix-blend-overlay"
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="border border-white/20 p-8 backdrop-blur-sm">
                    <span className="text-4xl font-serif">100%</span>
                    <span className="block text-xs uppercase tracking-widest mt-2">Success Rate</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        <div className="order-2 lg:order-1 relative h-[400px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1621155273156-1b437ac5151b?auto=format&fit=crop&q=80&w=1200" 
             alt="Drone Roof Inspection" 
             className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-[2s] group-hover:scale-105"
           />
           <div className="absolute inset-0 bg-[#06B6D4]/10 mix-blend-multiply"></div>
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#13161C]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4] mb-6">The Diagnostics</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-white uppercase leading-tight">
             X-Ray Vision <br/> For your Roof.
           </h3>
           <p className="text-lg text-gray-400 font-light leading-relaxed mb-12 max-w-md">
             We utilize thermal imaging drones and AI-assisted damage detection to find leaks that haven't even penetrated the drywall yet. We catch the problem at Stage 1, before it becomes a Stage 4 disaster.
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#0F1115] text-white border-r border-gray-900">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6">The Prescription</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-white uppercase leading-tight">
             Lifetime Immunity.
           </h3>
           <p className="text-lg text-gray-400 font-light leading-relaxed mb-12 max-w-md">
             We prescribe only the highest rated materials in the industry. Impact resistant shingles, silicone restoration membranes, and copper flashing. Once we operate, you won't see us again for decades.
           </p>
        </div>
        <div className="relative h-[400px] lg:h-auto overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=1200" 
             alt="Luxury Home Exterior" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 opacity-70"
           />
        </div>
      </div>
    </section>
  );
};

export default About;