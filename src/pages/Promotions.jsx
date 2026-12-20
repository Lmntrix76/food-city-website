import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, PartyPopper } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { IMAGES } from '@/lib/images';

const DEALS = [
  { badge: 'DOUBLE DEAL', badgeColor: 'bg-fc-red', image: IMAGES.DOUBLE_DEAL_01, title: 'TWO Fusion Chicken Burgers', desc: 'Inc. sides of hand-cut fries', original: 130, price: 85 },
  { badge: 'DOUBLE DEAL', badgeColor: 'bg-fc-red', image: IMAGES.DEAL_MENU_BOARD, title: 'TWO Old School Jumbo Mutton Burgers', desc: 'Inc. sides of hand-cut fries', original: 160, price: 120 },
  { badge: 'DOUBLE DEAL', badgeColor: 'bg-fc-red', image: IMAGES.DOUBLE_DEAL_03, title: 'TWO Chicken Shawarmas', desc: 'Grilled with salad, green peppers & tomatoes', original: 170, price: 120 },
  { badge: 'DOUBLE DEAL', badgeColor: 'bg-fc-red', image: IMAGES.DOUBLE_DEAL_04, title: 'TWO Steak Shawarmas', desc: 'Grilled with salad, green peppers & tomatoes', original: 190, price: 140 },
  { badge: 'MEAL DEAL', badgeColor: 'bg-fc-orange', image: IMAGES.TENDERS_DEAL, title: '6 Spicy Tenders + Fries + Dipping Sauce', desc: 'Spicy. Crispy. Full of flavour.', original: 120, price: 85 },
  { badge: 'MEAL DEAL', badgeColor: 'bg-fc-orange', image: IMAGES.TENDERS_SAUCE, title: '6 Spicy Tenders + Fries + Dipping Sauce', desc: 'Made to satisfy. Order now.', original: 120, price: 85 },
];

export default function Promotions() {
  const [email, setEmail] = useState('');
  const [notified, setNotified] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="bg-fc-black pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-fc-red/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center relative z-10">
          <p className="font-label font-600 text-fc-gold tracking-[4px] text-sm mb-3">LIMITED TIME</p>
          <h1 className="font-display text-6xl sm:text-8xl text-white mb-2">TODAY'S DEALS</h1>
          <p className="font-body text-fc-text-light text-lg">Limited time. Real savings. No gimmicks.</p>
        </div>
      </div>

      {/* Deals grid */}
      <section className="bg-fc-cream py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEALS.map((deal, i) => (
              <div key={i} className="bg-white rounded-fc-large overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] hover:-translate-y-1 transition-all duration-300 group">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  {/* Ribbon */}
                  <div className="absolute top-0 left-0">
                    <div className={`${deal.badgeColor} text-white font-label font-700 text-xs px-4 py-1.5`}>
                      {deal.badge}
                    </div>
                  </div>
                </div>
                {/* Body */}
                <div className="p-5">
                  <h3 className="font-heading font-800 text-fc-text-dark text-lg leading-tight mb-1">{deal.title}</h3>
                  <p className="font-body text-fc-text-light text-sm mb-4">{deal.desc}</p>
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-price font-700 text-fc-red text-3xl">R{deal.price}</span>
                    <span className="font-price text-fc-text-light text-sm line-through">R{deal.original}</span>
                    <span className="bg-green-100 text-green-700 text-xs font-label font-600 px-2 py-0.5 rounded-full">
                      Save R{deal.original - deal.price}
                    </span>
                  </div>
                  <Link to="/order"
                    className="mt-4 block w-full bg-fc-red text-white font-heading font-700 py-3 rounded-pill text-center text-sm hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)]">
                    ORDER THIS DEAL →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo cards from brand */}
      <section className="bg-fc-black py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="font-display text-4xl text-white text-center mb-10">MORE DEALS & OFFERS</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[IMAGES.PROMO_CARD_01, IMAGES.PROMO_CARD_02, IMAGES.DRINK_PROMO].map((img, i) => (
              <div key={i} className="rounded-card overflow-hidden group cursor-pointer">
                <img src={img} alt="Food City Promotion" className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty teaser */}
      <section className="bg-fc-cream py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-fc-dark rounded-fc-large p-10">
            <div className="mb-4 flex justify-center"><Gift className="w-12 h-12 text-fc-gold" /></div>
            <h2 className="font-display text-4xl text-white mb-3">REWARDS COMING SOON</h2>
            <p className="font-body text-fc-text-light mb-8 leading-relaxed">Get points with every order. Redeem for free food. Sign up now to be notified first.</p>
            {notified ? (
              <div className="bg-green-500/10 border border-green-500/30 rounded-card p-4">
                <p className="font-heading font-700 text-green-400 inline-flex items-center gap-2">You're on the list! <PartyPopper className="w-5 h-5" /></p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setNotified(true); }} className="flex flex-col sm:flex-row gap-3 justify-center">
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address" required
                  className="flex-1 max-w-xs bg-white/5 border border-white/20 rounded-pill px-5 py-3 text-white placeholder-white/40 font-body text-sm focus:outline-none focus:border-fc-red" />
                <button type="submit" className="bg-fc-gold text-fc-black font-heading font-700 px-6 py-3 rounded-pill text-sm hover:bg-fc-yellow transition-colors">
                  NOTIFY ME
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}