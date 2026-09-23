import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/mockData';
import type { Product } from '../types';
import { Plus } from 'lucide-react';

type CategoryFilter = 'all' | 'outer' | 'second-skin' | 'footing' | 'objects';

export const CollectionGrid: React.FC = () => {
  const { setSelectedProduct, addToCart, playMechanicalSound } = useStore();
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const categories = [
    { id: 'all', label: 'ALL STRUCTURES' },
    { id: 'outer', label: '01 / OUTER STRUCTURES' },
    { id: 'second-skin', label: '02 / SECOND SKIN' },
    { id: 'footing', label: '03 / FOOTING' },
    { id: 'objects', label: '04 / OBJECTS' }
  ];

  const filteredProducts = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  const handleFilterChange = (catId: CategoryFilter) => {
    playMechanicalSound('click');
    setFilter(catId);
  };

  const handleProductClick = (product: Product) => {
    playMechanicalSound('click');
    setSelectedProduct(product);
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product, product.sizes[0]);
  };

  return (
    <section id="collection" className="relative bg-soot-deep text-bone py-28 border-b border-hairline">
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between border-b border-hairline pb-8 mb-12 gap-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.25em] text-concrete mb-1">
              CATALOGUE ARCHIVE // 04
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-bone">
              FW26 COLLECTION
            </h2>
            <p className="font-serif italic text-concrete-light text-base sm:text-lg mt-2">
              Engineered garments, architectural footing, and volumetric objects.
            </p>
          </div>

          {/* Category Filter Tabs with Hairline Styling */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-[11px] tracking-widest">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleFilterChange(cat.id as CategoryFilter)}
                className={`px-3.5 py-2 border transition-all cursor-pointer ${
                  filter === cat.id
                    ? 'bg-bone text-soot border-bone font-medium'
                    : 'bg-[#121215] text-concrete border-hairline hover:border-bone/50 hover:text-bone'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Architectural Editorial Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-hairline">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product)}
              className="group relative bg-soot-deep p-6 sm:p-8 flex flex-col justify-between cursor-pointer hover:bg-[#121215] transition-colors duration-300"
            >
              {/* Product Head Metadata */}
              <div className="flex justify-between items-start font-mono text-[11px] text-concrete mb-4">
                <span className="tracking-widest text-bone">{product.code}</span>
                <span className="text-[10px] text-concrete tracking-widest">{product.categoryLabel.split('—')[1]?.trim() || ''}</span>
              </div>

              {/* Imagery Container with Aspect Ratio and Angle Hover */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-iron mb-6 border border-hairline">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover grayscale contrast-125 brightness-95 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                  loading="lazy"
                />
                
                {product.images[1] && (
                  <img
                    src={product.images[1]}
                    alt={`${product.name} secondary angle`}
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-95 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out"
                    loading="lazy"
                  />
                )}

                {/* Quick Add Mechanical Button */}
                <button
                  type="button"
                  onClick={(e) => handleQuickAdd(e, product)}
                  title={`Add ${product.name} to Bag`}
                  className="absolute bottom-3 right-3 p-2 bg-soot/90 backdrop-blur-sm border border-hairline text-bone hover:bg-bone hover:text-soot transition-colors duration-200"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Product Info Foot */}
              <div className="pt-2">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-display font-bold text-sm tracking-wider text-bone group-hover:text-white transition-colors">
                    {product.name}
                  </h3>
                  <span className="font-mono text-sm tracking-wider text-bone">
                    €{product.price.toLocaleString()}
                  </span>
                </div>

                <p className="font-serif italic text-xs text-concrete line-clamp-2 leading-relaxed mb-4">
                  {product.description}
                </p>

                <div className="flex justify-between items-center font-mono text-[10px] tracking-wider text-concrete/70 border-t border-hairline/50 pt-3">
                  <span>WEIGHT: {product.weight}</span>
                  <span className="text-bone/80 group-hover:text-bone group-hover:translate-x-1 transition-all">
                    INSPECT →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grid Footer Notice */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center font-mono text-[11px] text-concrete border-t border-hairline pt-6">
          <div>TOTAL CATALOGUED PIECES: {filteredProducts.length}</div>
          <div className="mt-2 sm:mt-0">ALL SIZES FABRICATED IN LIMITED EDITIONS OF 24</div>
        </div>
      </div>
    </section>
  );
};
