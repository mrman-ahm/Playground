// src/components/HeroProduct.tsx
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/mockData';
import { Check, ShieldAlert, ArrowRight, CornerDownRight } from 'lucide-react';

export const HeroProduct: React.FC = () => {
  const { addToCart, playMechanicalSound } = useStore();
  const product = PRODUCTS[0]; // FRAME JACKET 01
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('48');
  const [isAdded, setIsAdded] = useState(false);

  const sizeMetrics: Record<string, { chest: string; shoulder: string; length: string }> = {
    '46': { chest: '106 cm', shoulder: '49 cm', length: '64 cm' },
    '48': { chest: '110 cm', shoulder: '51 cm', length: '66 cm' },
    '50': { chest: '116 cm', shoulder: '53 cm', length: '68 cm' },
    '52': { chest: '122 cm', shoulder: '55 cm', length: '70 cm' }
  };

  const handleSizeSelect = (sz: string) => {
    playMechanicalSound('click');
    setSelectedSize(sz);
  };

  const handleAddAction = () => {
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2200);
  };

  return (
    <section id="hero-product" className="relative bg-soot-deep text-bone py-32 border-b border-hairline">
      <div className="max-w-[1880px] mx-auto px-6 sm:px-10">
        {/* Section Marker */}
        <div className="flex justify-between items-baseline border-b border-hairline pb-4 mb-16 font-mono text-[11px] tracking-[0.25em] text-concrete">
          <span>07 // FLAGSHIP STRUCTURAL OBJECT</span>
          <span className="hidden sm:inline">EDITION 01 OF 24</span>
          <span>€{product.price.toLocaleString()} EUR</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Gallery View: Left 7 Cols */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Large Viewport */}
            <div className="relative aspect-[4/5] w-full bg-iron border border-hairline overflow-hidden group">
              <img
                src={product.images[selectedImageIndex]}
                alt={`${product.name} view ${selectedImageIndex + 1}`}
                className="w-full h-full object-cover grayscale contrast-125 brightness-95 transition-all duration-700 ease-out"
              />
              
              <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-bone bg-soot/80 px-2.5 py-1 border border-hairline">
                VIEW {selectedImageIndex + 1} / 4 // {['FRONT ELEVATION', 'CANTILEVER PROFILE', 'LEATHER GRAIN', 'BONDED SEAM'][selectedImageIndex]}
              </div>

              <div className="absolute bottom-4 right-4 font-mono text-[10px] text-concrete bg-soot/80 px-2.5 py-1 border border-hairline">
                REF: {product.code}
              </div>
            </div>

            {/* Thumbnail Navigation Strip */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => {
                    playMechanicalSound('click');
                    setSelectedImageIndex(idx);
                  }}
                  className={`relative aspect-[4/3] bg-iron border overflow-hidden cursor-pointer transition-all ${
                    selectedImageIndex === idx
                      ? 'border-bone ring-1 ring-bone opacity-100'
                      : 'border-hairline opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                  <div className="absolute bottom-1 right-1 font-mono text-[8px] text-bone bg-soot/80 px-1">
                    0{idx + 1}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Commerce & Specification Column: Right 5 Cols */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <div className="font-mono text-xs tracking-widest text-concrete mb-2">
                {product.categoryLabel}
              </div>
              
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-bone mb-3">
                {product.name}
              </h2>

              <div className="font-mono text-2xl text-bone tracking-wider mb-6">
                €{product.price.toLocaleString()} <span className="text-xs text-concrete">TAX INCL.</span>
              </div>

              <p className="font-serif italic text-lg text-concrete-light leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Construction Anatomy Specs */}
              <div className="border-t border-hairline pt-6 mb-8">
                <div className="font-mono text-[11px] tracking-widest text-bone mb-4 flex items-center space-x-2">
                  <CornerDownRight size={14} className="text-concrete" />
                  <span>ENGINEERED SPECIFICATIONS</span>
                </div>
                <ul className="space-y-3 font-sans text-xs text-concrete">
                  {product.details.map((detail, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <span className="font-mono text-[10px] text-bone mt-0.5">0{i + 1}</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size Selection */}
              <div className="border-t border-hairline pt-6 mb-8">
                <div className="flex justify-between items-baseline mb-4 font-mono text-xs">
                  <span className="text-bone tracking-wider">SELECT STRUCTURAL SIZE (EU)</span>
                  <span className="text-concrete">
                    CHEST: {sizeMetrics[selectedSize]?.chest || '—'} / SHOULDER: {sizeMetrics[selectedSize]?.shoulder || '—'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleSizeSelect(sz)}
                      className={`py-3 text-center border font-mono text-xs tracking-widest transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-bone text-soot border-bone font-bold'
                          : 'bg-[#121215] text-concrete border-hairline hover:border-bone/50 hover:text-bone'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Functional Add-to-Bag Action */}
              <button
                type="button"
                onClick={handleAddAction}
                className={`w-full py-4.5 px-8 font-mono text-xs tracking-[0.25em] border transition-all cursor-pointer flex items-center justify-center space-x-3 ${
                  isAdded
                    ? 'bg-[#1e2025] text-white border-bone'
                    : 'bg-bone hover:bg-white text-soot border-bone font-medium'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check size={16} className="text-bone" />
                    <span>ITEM SECURED TO BAG [SIZE {selectedSize}]</span>
                  </>
                ) : (
                  <>
                    <span>ADD TO BAG // €{product.price.toLocaleString()}</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-concrete tracking-widest">
                <span>WHITE-GLOVE COURIER DISPATCH</span>
                <span>AUTHENTICATION CERTIFICATE INCLUDED</span>
              </div>
            </div>

            {/* Atelier Craftsmanship Note */}
            <div className="border border-hairline p-5 bg-[#121215] font-mono text-[11px] text-concrete flex items-start space-x-3">
              <ShieldAlert size={16} className="text-bone shrink-0 mt-0.5" />
              <div>
                <span className="text-bone block mb-0.5">LIFETIME ATELIER WARRANTY:</span>
                All structural joints, carbon armatures, and titanium pivots are calibrated and serviced annually free of charge by Atelier Lith Paris.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
