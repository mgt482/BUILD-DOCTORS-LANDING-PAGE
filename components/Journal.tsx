/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { JOURNAL_ARTICLES } from '../constants';
import { JournalArticle } from '../types';

interface JournalProps {
  onArticleClick: (article: JournalArticle) => void;
}

const Journal: React.FC<JournalProps> = ({ onArticleClick }) => {
  return (
    <section id="journal" className="bg-[#13161C] py-32 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 pb-8 border-b border-gray-800">
            <div>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#06B6D4] mb-4">Maintenance Log</span>
                <h2 className="text-4xl md:text-6xl font-serif text-white uppercase">Field Notes</h2>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {JOURNAL_ARTICLES.map((article) => (
                <div key={article.id} className="group cursor-pointer flex flex-col text-left" onClick={() => onArticleClick(article)}>
                    <div className="w-full aspect-[16/9] overflow-hidden mb-8 bg-gray-900 border border-gray-800 relative">
                        <img 
                            src={article.image} 
                            alt={article.title} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute bottom-0 left-0 bg-[#06B6D4] text-black text-xs font-bold px-4 py-2">READ REPORT</div>
                    </div>
                    <div className="flex flex-col flex-1 text-left">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">{article.date}</span>
                        <h3 className="text-2xl font-serif text-white mb-4 leading-tight group-hover:text-[#06B6D4] transition-colors">{article.title}</h3>
                        <p className="text-gray-400 font-light leading-relaxed">{article.excerpt}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;