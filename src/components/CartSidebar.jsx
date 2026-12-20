import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { getCart, saveCart, removeFromCart, updateQty, getCartTotal } from '@/lib/cart';
import { useNavigate } from 'react-router-dom';

export default function CartSidebar({ open, onClose }) {
  const [cart, setCart] = useState(getCart());
  const navigate = useNavigate();

  useEffect(() => {
    const update = () => setCart(getCart());
    window.addEventListener('fc-cart-update', update);
    return () => window.removeEventListener('fc-cart-update', update);
  }, []);

  const handleRemove = (id) => {
    setCart(removeFromCart(id));
    window.dispatchEvent(new Event('fc-cart-update'));
  };

  const handleQty = (id, qty) => {
    setCart(updateQty(id, qty));
    window.dispatchEvent(new Event('fc-cart-update'));
  };

  const total = getCartTotal(cart);
  const delivery = cart.length > 0 ? 30 : 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-fc-red" />
            <span className="font-heading font-700 text-fc-text-dark">YOUR ORDER</span>
            {cart.length > 0 && <span className="bg-fc-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cart.length}</span>}
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingBag className="w-16 h-16 text-gray-200" />
              <p className="font-heading font-600 text-fc-text-mid">Your cart is empty</p>
              <p className="font-body text-fc-text-light text-sm">Add some delicious items from our menu</p>
              <button onClick={() => { onClose(); navigate('/menu'); }}
                className="bg-fc-red text-white font-heading font-700 px-6 py-2.5 rounded-pill text-sm">
                Browse Menu
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-3">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-600 text-fc-text-dark text-sm leading-tight truncate">{item.name}</p>
                  <p className="font-price text-fc-red font-700 text-sm">R{item.price}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <button onClick={() => handleQty(item.id, item.qty - 1)}
                      className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-fc-red hover:text-white transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-heading font-600 text-sm w-5 text-center">{item.qty}</span>
                    <button onClick={() => handleQty(item.id, item.qty + 1)}
                      className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-fc-red hover:text-white transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => handleRemove(item.id)} className="text-fc-text-light hover:text-fc-red transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                  <span className="font-price font-700 text-fc-text-dark text-sm">R{item.price * item.qty}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <div className="border-t px-5 py-4">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="font-body text-fc-text-mid">Subtotal</span>
                <span className="font-price font-600">R{total}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-body text-fc-text-mid">Delivery</span>
                <span className="font-price font-600">R{delivery}</span>
              </div>
              <div className="flex justify-between pt-2 border-t">
                <span className="font-heading font-700 text-fc-text-dark">TOTAL</span>
                <span className="font-price font-700 text-fc-red text-lg">R{total + delivery}</span>
              </div>
            </div>
            <button
              onClick={() => { onClose(); navigate('/order'); }}
              className="w-full bg-fc-red text-white font-heading font-700 py-3.5 rounded-pill hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)] text-sm"
            >
              PROCEED TO CHECKOUT →
            </button>
          </div>
        )}
      </div>
    </>
  );
}