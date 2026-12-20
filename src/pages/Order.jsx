import React, { useState, useEffect } from 'react';
import { Minus, Plus, X, ShoppingBag, CheckCircle, MapPin, Clock, Store, Truck, CreditCard, Banknote, Landmark } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getCart, saveCart, removeFromCart, updateQty, getCartTotal, clearCart } from '@/lib/cart';

function Step({ num, label, active, done }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-heading font-700 text-sm transition-colors ${done ? 'bg-green-500 text-white' : active ? 'bg-fc-red text-white' : 'bg-gray-200 text-fc-text-light'}`}>
        {done ? '✓' : num}
      </div>
      <span className={`font-heading font-600 text-sm ${active ? 'text-fc-red' : 'text-fc-text-light'}`}>{label}</span>
    </div>
  );
}

export default function Order() {
  const [cart, setCart] = useState(getCart());
  const [orderType, setOrderType] = useState('collection');
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', note: '' });
  const [payment, setPayment] = useState('cash');
  const [confirmed, setConfirmed] = useState(false);
  const [orderNum] = useState(() => `FC-2025-${String(Math.floor(Math.random() * 9000) + 1000)}`);

  useEffect(() => {
    const update = () => setCart(getCart());
    window.addEventListener('fc-cart-update', update);
    return () => window.removeEventListener('fc-cart-update', update);
  }, []);

  const handleQty = (id, qty) => {
    setCart(updateQty(id, qty));
    window.dispatchEvent(new Event('fc-cart-update'));
  };

  const handleRemove = (id) => {
    setCart(removeFromCart(id));
    window.dispatchEvent(new Event('fc-cart-update'));
  };

  const total = getCartTotal(cart);
  const delivery = orderType === 'delivery' ? 30 : 0;
  const grand = total + delivery;

  const handleConfirm = () => {
    clearCart();
    window.dispatchEvent(new Event('fc-cart-update'));
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-fc-cream flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 pt-20">
          <div className="bg-white rounded-fc-large shadow-[var(--shadow-float)] p-10 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="font-display text-5xl text-fc-text-dark mb-2">ORDER CONFIRMED!</h2>
            <p className="font-body text-fc-text-light mb-4">Thank you for your order</p>
            <div className="bg-fc-cream rounded-card p-4 mb-6">
              <p className="font-label font-600 text-fc-text-light text-xs tracking-widest mb-1">ORDER NUMBER</p>
              <p className="font-price font-700 text-fc-red text-2xl">{orderNum}</p>
            </div>
            <div className="flex items-center justify-center gap-2 text-fc-text-mid mb-8">
              <Clock className="w-4 h-4" />
              <span className="font-body text-sm">{orderType === 'delivery' ? 'Estimated delivery: 35–45 min' : 'Ready for collection: 15–20 min'}</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="relative group">
                <button className="w-full bg-gray-100 text-fc-text-mid font-heading font-700 py-3 rounded-pill text-sm cursor-not-allowed">
                  TRACK YOUR ORDER
                </button>
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-fc-black text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 whitespace-nowrap">
                  Coming soon
                </div>
              </div>
              <a href="/" className="w-full bg-fc-red text-white font-heading font-700 py-3 rounded-pill text-sm text-center hover:bg-fc-red-dark transition-colors">
                BACK TO HOME
              </a>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fc-cream">
      <Navbar />
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h1 className="font-display text-5xl sm:text-6xl text-fc-text-dark mb-8">YOUR ORDER</h1>

          {/* Order type toggle */}
          <div className="flex mb-8 bg-white rounded-pill shadow-sm p-1 max-w-xs">
            {[
              { val: 'collection', label: <span className="inline-flex items-center gap-1.5"><Store className="w-3.5 h-3.5" /> COLLECTION</span> },
              { val: 'delivery', label: <span className="inline-flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> DELIVERY</span> },
            ].map(({ val, label }) => (
              <button key={val} onClick={() => setOrderType(val)}
                className={`flex-1 py-2.5 rounded-pill font-heading font-700 text-xs transition-colors ${orderType === val ? 'bg-fc-red text-white shadow' : 'text-fc-text-mid'}`}>
                {label}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left — builder */}
            <div className="lg:col-span-3">
              {/* Step indicator */}
              {cart.length > 0 && (
                <div className="flex items-center gap-4 mb-8 bg-white rounded-card px-5 py-4 shadow-sm">
                  <Step num={1} label="Your Details" active={step === 1} done={step > 1} />
                  <div className="flex-1 h-px bg-gray-200" />
                  <Step num={2} label="Delivery / Collection" active={step === 2} done={step > 2} />
                  <div className="flex-1 h-px bg-gray-200" />
                  <Step num={3} label="Payment" active={step === 3} done={step > 3} />
                </div>
              )}

              {cart.length === 0 ? (
                <div className="bg-white rounded-card p-12 text-center shadow-sm">
                  <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                  <p className="font-heading font-700 text-fc-text-mid text-xl mb-2">Your cart is empty</p>
                  <p className="font-body text-fc-text-light text-sm mb-6">Browse our menu and add some delicious items</p>
                  <a href="/menu" className="inline-block bg-fc-red text-white font-heading font-700 px-8 py-3 rounded-pill text-sm hover:bg-fc-red-dark transition-colors">
                    BROWSE MENU
                  </a>
                </div>
              ) : step === 1 ? (
                <div className="bg-white rounded-card p-6 shadow-sm">
                  <h2 className="font-heading font-700 text-fc-text-dark text-lg mb-5">Your Details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[['name', 'Full Name', 'text'], ['phone', 'Phone Number', 'tel'], ['email', 'Email Address', 'email']].map(([field, label, type]) => (
                      <div key={field} className={field === 'email' ? 'sm:col-span-2' : ''}>
                        <label className="font-label font-600 text-fc-text-mid text-xs tracking-widest block mb-1">{label.toUpperCase()}</label>
                        <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                          className="w-full border border-gray-200 rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red transition-colors"
                          placeholder={label} />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setStep(2)} disabled={!form.name || !form.phone}
                    className="mt-6 w-full bg-fc-red text-white font-heading font-700 py-3.5 rounded-pill text-sm hover:bg-fc-red-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                    CONTINUE →
                  </button>
                </div>
              ) : step === 2 ? (
                <div className="bg-white rounded-card p-6 shadow-sm">
                  <h2 className="font-heading font-700 text-fc-text-dark text-lg mb-5">
                    {orderType === 'delivery' ? 'Delivery Address' : 'Collection Details'}
                  </h2>
                  {orderType === 'delivery' ? (
                    <>
                      <textarea value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                        placeholder="Full delivery address"
                        className="w-full border border-gray-200 rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red h-24 resize-none mb-4" />
                      <div className="flex items-center gap-2 text-fc-text-mid text-sm mb-2">
                        <Clock className="w-4 h-4 text-fc-red" />
                        <span className="font-body">Estimated delivery: <strong>35–45 min</strong></span>
                      </div>
                      <p className="font-body text-fc-text-light text-xs">We deliver within selected Durban areas.</p>
                    </>
                  ) : (
                    <div className="bg-fc-cream rounded-card p-4 flex gap-3">
                      <MapPin className="w-5 h-5 text-fc-red flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-heading font-600 text-fc-text-dark text-sm">Sunway Centre, 65 Overport Drive</p>
                        <p className="font-body text-fc-text-light text-xs">Essenwood, Durban, 4091</p>
                        <div className="flex items-center gap-2 mt-2 text-fc-text-mid text-xs">
                          <Clock className="w-3.5 h-3.5 text-fc-red" />
                          <span className="font-body">Ready in approximately <strong>15–20 min</strong></span>
                        </div>
                      </div>
                    </div>
                  )}
                  <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                    placeholder="Special instructions (optional)"
                    className="w-full border border-gray-200 rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red h-20 resize-none mt-4 mb-4" />
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="flex-1 border border-gray-200 text-fc-text-mid font-heading font-700 py-3 rounded-pill text-sm hover:border-fc-red hover:text-fc-red transition-colors">
                      ← BACK
                    </button>
                    <button onClick={() => setStep(3)} className="flex-1 bg-fc-red text-white font-heading font-700 py-3 rounded-pill text-sm hover:bg-fc-red-dark transition-colors">
                      CONTINUE →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-card p-6 shadow-sm">
                  <h2 className="font-heading font-700 text-fc-text-dark text-lg mb-5">Payment Method</h2>
                  <div className="grid gap-3 mb-6">
                    {[
                      { val: 'card', icon: <CreditCard className="w-6 h-6 text-fc-red" />, label: 'Pay by Card' },
                      { val: 'cash', icon: <Banknote className="w-6 h-6 text-fc-red" />, label: 'Cash on Delivery/Collection' },
                      { val: 'eft', icon: <Landmark className="w-6 h-6 text-fc-red" />, label: 'EFT Payment' },
                    ].map(({ val, icon, label }) => (
                      <button key={val} onClick={() => setPayment(val)}
                        className={`flex items-center gap-4 p-4 rounded-card border-2 transition-colors text-left ${payment === val ? 'border-fc-red bg-fc-red/5' : 'border-gray-200 hover:border-gray-300'}`}>
                        {icon}
                        <span className="font-heading font-600 text-fc-text-dark">{label}</span>
                        {payment === val && <span className="ml-auto w-5 h-5 rounded-full bg-fc-red flex items-center justify-center"><span className="text-white text-xs">✓</span></span>}
                      </button>
                    ))}
                  </div>
                  {payment === 'eft' && (
                    <div className="bg-fc-cream rounded-card p-4 mb-4 text-sm">
                      <p className="font-heading font-600 text-fc-text-dark mb-1">Banking Details</p>
                      <p className="font-body text-fc-text-light">Contact us on WhatsApp for EFT details: <a href="https://wa.me/27638338488" className="text-fc-red">063 833 8488</a></p>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)} className="flex-1 border border-gray-200 text-fc-text-mid font-heading font-700 py-3 rounded-pill text-sm hover:border-fc-red hover:text-fc-red transition-colors">
                      ← BACK
                    </button>
                    <button onClick={handleConfirm} className="flex-1 bg-fc-red text-white font-heading font-700 py-3 rounded-pill text-sm hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)]">
                      PLACE ORDER →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right — cart */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-card shadow-sm sticky top-24">
                <div className="px-5 py-4 border-b">
                  <h2 className="font-heading font-700 text-fc-text-dark">YOUR CART ({cart.length} items)</h2>
                </div>
                <div className="divide-y max-h-[50vh] overflow-y-auto">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 px-4 py-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" loading="lazy" />
                      <div className="flex-1 min-w-0">
                        <p className="font-heading font-600 text-fc-text-dark text-xs truncate">{item.name}</p>
                        <p className="font-price text-fc-red font-700 text-sm">R{item.price}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <button onClick={() => handleQty(item.id, item.qty - 1)} className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-xs hover:bg-fc-red hover:text-white transition-colors">−</button>
                          <span className="font-heading font-600 text-xs">{item.qty}</span>
                          <button onClick={() => handleQty(item.id, item.qty + 1)} className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-xs hover:bg-fc-red hover:text-white transition-colors">+</button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button onClick={() => handleRemove(item.id)}><X className="w-3.5 h-3.5 text-fc-text-light hover:text-fc-red" /></button>
                        <span className="font-price font-700 text-xs">R{item.price * item.qty}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-5 py-4 border-t bg-fc-cream/50 rounded-b-card">
                  <div className="space-y-1.5 mb-4">
                    <div className="flex justify-between text-sm"><span className="font-body text-fc-text-mid">Subtotal</span><span className="font-price font-600">R{total}</span></div>
                    <div className="flex justify-between text-sm"><span className="font-body text-fc-text-mid">{orderType === 'delivery' ? 'Delivery' : 'Collection'}</span><span className="font-price font-600">{delivery > 0 ? `R${delivery}` : 'Free'}</span></div>
                    <div className="flex justify-between pt-2 border-t"><span className="font-heading font-700 text-fc-text-dark">TOTAL</span><span className="font-price font-700 text-fc-red text-lg">R{grand}</span></div>
                  </div>
                  {cart.length > 0 && step < 3 && (
                    <button onClick={() => setStep(s => Math.min(s + 1, 3))} className="w-full bg-fc-red text-white font-heading font-700 py-3 rounded-pill text-sm hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)]">
                      PROCEED TO CHECKOUT →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}