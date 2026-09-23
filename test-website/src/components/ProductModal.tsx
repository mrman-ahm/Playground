// src/components/ProductModal.tsx
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Check, ArrowRight, Shield } from 'lucide-react';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, playMechanicalSound } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [added, setAdded] = useState(false);

  if (!selectedProduct) return null;

  const currentSize = selectedSize || selectedProduct.sizes[0];

  const handleClose = () => {
    playMechanicalSound('click');
    setSelectedProduct(null);
  };

  const handleSizeClick = (sz: string) => {
    playMechanicalSound('click');
    setSelectedSize(sz);
  };

  const handleAddToCart = () => {
    addToCart(selectedProduct, currentSize);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setSelectedProduct(null);
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-soot/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={handleClose}
    >
      <div
        className="relative bg-soot-deep border border-hairline max-w-5xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-10 text-bone shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 text-concrete hover:text-bone border border-hairline hover:border-bone transition-colors"
          aria-label="Close product inspector"
        >
          <X size={16} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Gallery View: 6 Cols */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] w-full bg-iron border border-hairline overflow-hidden">
              <img
                src={selectedProduct.images[selectedImage] || selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover grayscale contrast-125 brightness-95"
              />
              <div className="absolute top-3 left-3 font-mono text-[10px] text-bone bg-soot/80 px-2 py-1 border border-hairline">
                REF: {selectedProduct.code}
              </div>
            </div>

            {selectedProduct.images.length > 1 && (
              <div className="flex space-x-3">
                {selectedProduct.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => {
                      playMechanicalSound('click');
                      setSelectedImage(i);
                    }}
                    className={`relative w-16 h-20 bg-iron border overflow-hidden cursor-pointer transition-all ${
                      selectedImage === i ? 'border-bone ring-1 ring-bone' : 'border-hairline opacity-60'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Angle ${i + 1}`}
                      className="w-full h-full object-cover grayscale contrast-125"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Commerce: 6 Cols */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <div className="font-mono text-xs text-concrete tracking-widest mb-1">
                {selectedProduct.categoryLabel}
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-bone mb-2">
                {selectedProduct.name}
              </h2>
              <div className="font-mono text-xl text-bone tracking-wider mb-4">
                €{selectedProduct.price.toLocaleString()} EUR
              </div>

              <p className="font-serif italic text-base text-concrete-light leading-relaxed mb-6">
                {selectedProduct.description}
              </p>

              {/* Technical Spec List */}
              <div className="border-t border-hairline pt-4 mb-6">
                <div className="font-mono text-[11px] text-bone tracking-wider mb-3">
                  CONSTRUCTION & MATERIAL LOG:
                </div>
                <ul className="space-y-2 font-sans text-xs text-concrete">
                  {selectedProduct.details.map((d, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="font-mono text-[10px] text-bone">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Material Composition & Origin */}
              <div className="space-y-2 font-mono text-xs border-t border-hairline pt-4 text-concrete">
                <div>
                  <span className="text-bone">SUBSTRATE:</span> {selectedProduct.materials}
                </div>
                <div>
                  <span className="text-bone">MASS:</span> {selectedProduct.weight}
                </div>
                <div>
                  <span className="text-bone">FABRICATION:</span> {selectedProduct.origin}
                </div>
              </div>

              {/* Size Selection */}
              <div className="border-t border-hairline pt-4 my-6">
                <div className="font-mono text-xs text-bone tracking-wider mb-3">
                  SPECIFY SIZE:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => handleSizeClick(sz)}
                      className={`px-4 py-2 border font-mono text-xs tracking-wider transition-all cursor-pointer ${
                        currentSize === sz
                          ? 'bg-bone text-soot border-bone font-bold'
                          : 'bg-[#121215] text-concrete border-hairline hover:border-bone/50 hover:text-bone'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Bag Button */}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`w-full py-4 font-mono text-xs tracking-[0.25em] border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                  added
                    ? 'bg-[#1e2025] text-white border-bone'
                    : 'bg-bone hover:bg-white text-soot border-bone font-medium'
                }`}
              >
                {added ? (
                  <>
                    <Check size={16} />
                    <span>ITEM SECURED TO BAG</span>
                  </>
                ) : (
                  <>
                    <span>ACQUIRE ITEM // €{selectedProduct.price.toLocaleString()}</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center space-x-2 font-mono text-[10px] text-concrete/70 border-t border-hairline pt-3">
              <Shield size={12} />
              <span>AUTHENTICITY GUARANTEED // SERIAL DEBOSSED ATELIER LITH</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
