// src/components/BagDrawer.tsx
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

export const BagDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    playMechanicalSound
  } = useStore();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    playMechanicalSound('snap');
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      setTimeout(() => {
        setCheckoutComplete(false);
        setIsCartOpen(false);
      }, 3500);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-soot/80 backdrop-blur-sm transition-opacity"
        onClick={() => {
          playMechanicalSound('click');
          setIsCartOpen(false);
        }}
      />

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-soot-deep border-l border-hairline h-full flex flex-col justify-between z-10 text-bone shadow-2xl">
        {/* Drawer Header */}
        <div className="p-6 border-b border-hairline flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="font-display font-bold tracking-wider text-base">ACQUISITION BAG</span>
            <span className="font-mono text-xs text-concrete">[{cartCount} ITEMS]</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playMechanicalSound('click');
              setIsCartOpen(false);
            }}
            className="p-1.5 text-concrete hover:text-bone border border-hairline hover:border-bone transition-colors"
            aria-label="Close bag"
          >
            <X size={16} />
          </button>
        </div>

        {/* Checkout Completed Confirmation */}
        {checkoutComplete ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
            <CheckCircle size={48} className="text-bone animate-pulse" />
            <h3 className="font-display font-bold text-xl tracking-wider">ACQUISITION DISPATCHED</h3>
            <p className="font-serif italic text-concrete text-sm">
              Your architectural order has been secured. An Atelier Lith concierge has been assigned to coordinate your private delivery.
            </p>
            <div className="font-mono text-[10px] text-concrete pt-4 border-t border-hairline w-full">
              ORDER REF: LITH-FW26-0882A
            </div>
          </div>
        ) : (
          <>
            {/* Bag Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-concrete space-y-3">
                  <div className="font-mono text-xs tracking-widest">BAG IS EMPTY</div>
                  <p className="font-serif italic text-sm">
                    No load-bearing pieces have been assigned to your order.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex space-x-4 border-b border-hairline/60 pb-6"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-20 h-26 bg-iron border border-hairline overflow-hidden shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover grayscale contrast-125"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start font-mono text-xs">
                          <span className="font-display font-bold text-bone tracking-wide">
                            {item.product.name}
                          </span>
                          <span className="text-bone">
                            €{(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                        <div className="font-mono text-[10px] text-concrete mt-1">
                          REF: {item.product.code} // SIZE: {item.size}
                        </div>
                      </div>

                      {/* Quantity and Remove Row */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-hairline">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.size, -1)}
                            className="p-1 text-concrete hover:text-bone hover:bg-[#202024] transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 font-mono text-xs text-bone">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.size, 1)}
                            className="p-1 text-concrete hover:text-bone hover:bg-[#202024] transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.size)}
                          className="text-concrete hover:text-red-400 text-xs transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer & Order Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-hairline bg-soot space-y-4">
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between text-concrete">
                    <span>SUBTOTAL:</span>
                    <span className="text-bone">€{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-concrete">
                    <span>WHITE-GLOVE COURIER:</span>
                    <span className="text-bone">COMPLIMENTARY</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-bone border-t border-hairline pt-2">
                    <span>TOTAL:</span>
                    <span>€{cartTotal.toLocaleString()} EUR</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full py-4 bg-bone hover:bg-white text-soot font-mono text-xs tracking-[0.2em] font-medium border border-bone transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  {isCheckingOut ? (
                    <span>PROCESSING ENCRYPTED ORDER...</span>
                  ) : (
                    <>
                      <span>INITIATE ACQUISITION</span>
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center space-x-2 font-mono text-[9px] text-concrete/70 tracking-widest pt-2">
                  <ShieldCheck size={12} />
                  <span>ENC-256 BIT ATELIER VAULT TRANSACTION</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
