/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group flex flex-col cursor-pointer bg-[#0F1115] border border-gray-800 hover:border-[#06B6D4] transition-all duration-500 overflow-hidden" onClick={() => onClick(product)}>
      <div className="relative w-full aspect-[16/10] overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        
        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
        
        {/* Plus Icon Overlay */}
        <div className="absolute bottom-0 right-0 bg-[#0F1115] p-4 border-t border-l border-gray-800 group-hover:border-[#06B6D4] transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-white group-hover:text-[#06B6D4]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
             </svg>
        </div>
      </div>
      
      <div className="p-8">
        <span className="text-xs font-bold text-[#06B6D4] uppercase tracking-widest mb-2 block">{product.category}</span>
        <h3 className="text-2xl font-serif font-medium text-white mb-2 group-hover:text-[#06B6D4] transition-colors">{product.name}</h3>
        <p className="text-sm font-light text-gray-400 leading-relaxed">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;