
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribeStatus('loading');
    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <footer className="bg-[#0A0C10] pt-24 pb-12 px-6 text-gray-400 border-t border-gray-900">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-4">
          <div className="flex items-center gap-3 mb-8">
             <div className="relative h-10 w-10 flex-shrink-0">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M20 20 H 45 C 55 20 60 25 60 35 C 60 42 55 45 50 45 C 55 45 60 48 60 55 C 60 65 55 70 45 70 H 20 V 20 Z" stroke="white" strokeWidth="6" />
                    <path d="M40 15 H 60 C 80 15 90 30 90 50 C 90 70 80 85 60 85 H 40" stroke="#06B6D4" strokeWidth="6" strokeOpacity="0.5" />
                    <path d="M10 50 H 30 L 40 30 L 50 70 L 60 50 H 95" stroke="#06B6D4" strokeWidth="3" />
                    <path d="M15 20 L 50 5 L 85 20" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </svg>
            </div>
            <span className="font-serif text-2xl text-white uppercase">Build Doctors</span>
          </div>
          <p className="max-w-xs font-light leading-relaxed text-sm">
            Restoring the structural integrity of homes and businesses. 
            Licensed, Insured, and Precision Driven.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-bold text-white mb-6 tracking-widest text-xs uppercase">Services</h4>
          <ul className="space-y-4 font-light text-sm">
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#06B6D4] transition-colors">Roof Replacement</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#06B6D4] transition-colors">Storm Restoration</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#06B6D4] transition-colors">Commercial</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#06B6D4] transition-colors">Emergency Repair</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-bold text-white mb-6 tracking-widest text-xs uppercase">Company</h4>
          <ul className="space-y-4 font-light text-sm">
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#06B6D4] transition-colors">Diagnosis Process</a></li>
            <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-[#06B6D4] transition-colors">Field Notes</a></li>
            <li><button onClick={() => document.getElementById('assistant-trigger')?.click()} className="hover:text-[#06B6D4] transition-colors text-left">Contact Consultant</button></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-bold text-white mb-6 tracking-widest text-xs uppercase">Contractor Alerts</h4>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="email@domain.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
              className="bg-transparent border-b border-gray-700 py-2 text-lg outline-none focus:border-[#06B6D4] transition-colors placeholder-gray-700 text-white disabled:opacity-50" 
            />
            <button 
              onClick={handleSubscribe}
              disabled={subscribeStatus !== 'idle' || !email}
              className="self-start text-sm font-bold uppercase tracking-widest mt-2 text-[#06B6D4] hover:text-white disabled:cursor-default disabled:opacity-50 transition-colors"
            >
              {subscribeStatus === 'idle' && 'Get Seasonal Tips'}
              {subscribeStatus === 'loading' && 'Processing...'}
              {subscribeStatus === 'success' && 'You are on the list'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-20 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest opacity-40">
        <p>&copy; 2025 Build Doctors. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
