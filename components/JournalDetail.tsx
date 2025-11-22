/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { JournalArticle } from '../types';

interface JournalDetailProps {
  article: JournalArticle;
  onBack: () => void;
}

const JournalDetail: React.FC<JournalDetailProps> = ({ article, onBack }) => {
  return (
    <div className="min-h-screen bg-[#0F1115] animate-fade-in-up">
       {/* Hero Image for Article */}
       <div className="w-full h-[50vh] md:h-[60vh] relative overflow-hidden">
          <img 
             src={article.image} 
             alt={article.title} 
             className="w-full h-full object-cover grayscale-[0.5]"
          />
          <div className="absolute inset-0 bg-black/60"></div>
       </div>

       <div className="max-w-3xl mx-auto px-6 md:px-12 -mt-32 relative z-10 pb-32">
          <div className="bg-[#13161C] p-8 md:p-16 shadow-2xl shadow-[#06B6D4]/5 border border-gray-800">
             <div className="flex justify-between items-center mb-12 border-b border-gray-800 pb-8">
                <button 
                  onClick={onBack}
                  className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#06B6D4] transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                  Return to Notes
                </button>
                <span className="text-xs font-bold uppercase tracking-widest text-[#06B6D4]">{article.date}</span>
             </div>

             <h1 className="text-3xl md:text-5xl font-serif text-white mb-12 leading-tight text-center uppercase">
               {article.title}
             </h1>

             <div className="prose prose-invert prose-lg mx-auto font-light leading-loose text-gray-300">
               {article.content}
             </div>
             
             <div className="mt-16 pt-12 border-t border-gray-800 flex justify-center">
                 <span className="text-2xl font-serif font-bold text-white tracking-wider">Build Doctors</span>
             </div>
          </div>
       </div>
    </div>
  );
};

export default JournalDetail;