/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  
  return (
    <div className="pt-24 min-h-screen bg-[#0F1115] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#06B6D4] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Services
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Main Image Only */}
          <div className="flex flex-col gap-4">
            <div className="w-full aspect-video bg-gray-900 border border-gray-800 relative group">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale-[0.3]"
              />
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#06B6D4]"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#06B6D4]"></div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center max-w-xl">
             <span className="text-sm font-bold text-[#06B6D4] uppercase tracking-widest mb-2">{product.category}</span>
             <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 uppercase">{product.name}</h1>
             <p className="text-xl text-gray-400 italic font-serif mb-8">"{product.tagline}"</p>
             
             <p className="text-gray-300 leading-relaxed font-light text-lg mb-8 border-b border-gray-800 pb-8">
               {product.longDescription || product.description}
             </p>

             <div className="flex flex-col gap-4">
               <button 
                 onClick={() => onAddToCart(product)}
                 className="w-full py-5 bg-[#06B6D4] text-[#0F1115] uppercase tracking-widest text-sm font-bold hover:bg-white transition-colors shadow-[0_0_15px_rgba(6,182,212,0.2)]"
               >
                 Request Free Inspection
               </button>
               
               <div className="mt-8">
                   <h4 className="text-white font-serif uppercase tracking-widest mb-4 text-sm">Treatment Specifications</h4>
                   <ul className="space-y-3 text-sm text-gray-400">
                     {product.features.map((feature, idx) => (
                       <li key={idx} className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 bg-[#06B6D4]"></div>
                         {feature}
                       </li>
                     ))}
                   </ul>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;