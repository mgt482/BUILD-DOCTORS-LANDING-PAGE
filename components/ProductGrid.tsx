/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';

const categories = ['All', 'Roofing', 'Restoration', 'Commercial', 'Exterior'];

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="py-32 px-6 md:px-12 bg-[#13161C]">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col items-start mb-24 space-y-6 border-b border-gray-800 pb-12">
          <span className="text-[#06B6D4] font-bold tracking-widest uppercase text-sm">Capabilities</span>
          <h2 className="text-4xl md:text-6xl font-serif text-white uppercase">Operating Theater</h2>
          <p className="text-gray-400 max-w-xl">From emergency triage to full structural reconstruction, our team is equipped to handle the most complex exterior projects.</p>
          
          {/* Minimal Filter */}
          <div className="flex flex-wrap gap-8 pt-8 w-full">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm uppercase tracking-widest pb-1 border-b-2 transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'border-[#06B6D4] text-white' 
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Large Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;