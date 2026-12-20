import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { IMAGES } from '@/lib/images';
import { Link } from 'react-router-dom';
import { Moon, Target, Eye, Heart } from 'lucide-react';

export default function About() {
  const [lightbox, setLightbox] = useState(null);

  const menuPrints = [IMAGES.MENU_BOARD, IMAGES.SMASH_CARD, IMAGES.DEAL_MENU_BOARD];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.PIZZA_BOX_OPEN} alt="Food City Overport" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-fc-black via-fc-black/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 pb-16 pt-24">
          <h1 className="font-display text-6xl sm:text-9xl text-white mb-3">THE FOOD CITY STORY</h1>
          <p className="font-body text-white/80 text-xl sm:text-2xl">From Overport, to Durban's hearts.</p>
        </div>
      </section>

      {/* Origin story */}
      <section className="bg-fc-cream py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-label font-600 text-fc-red tracking-[4px] text-sm mb-4">OUR STORY</p>
              <h2 className="font-display text-5xl text-fc-text-dark mb-6">BORN IN OVERPORT</h2>
              <p className="font-body text-fc-text-mid leading-relaxed text-lg mb-5">
                Food City Overport was born from a simple belief: great food shouldn't require a reservation or a corporate dining room. It should be on every corner, accessible to everyone, made with care and cooked to order.
              </p>
              <p className="font-body text-fc-text-mid leading-relaxed text-lg mb-8">
                We set up shop in the heart of Overport — one of Durban's most vibrant, diverse, and food-loving communities. Every recipe we make carries the DNA of Durban cuisine: bold spices, generous portions, real ingredients.
              </p>
              <div className="inline-flex items-center gap-3 border-2 border-fc-gold rounded-card px-5 py-3">
                <Moon className="w-6 h-6 text-fc-gold" />
                <div>
                  <p className="font-heading font-700 text-fc-gold text-sm">HALAAL CERTIFIED</p>
                  <p className="font-body text-fc-text-light text-xs">Every item. No exceptions.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src={IMAGES.BUNNY_01} alt="Food City Overport" className="w-full rounded-fc-large object-cover h-[400px]" loading="lazy" />
              <div className="absolute -bottom-4 -left-4 bg-fc-red rounded-card p-4 shadow-[var(--shadow-red)]">
                <p className="font-display text-4xl text-white">8+</p>
                <p className="font-label text-white/80 text-xs">YEARS SERVING DURBAN</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-fc-black py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="font-display text-5xl text-white text-center mb-14">WHO WE ARE</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { label: 'MISSION', icon: <Target className="w-8 h-8 text-fc-gold" />, text: 'To serve the most flavourful, freshest Halaal fast food in KwaZulu-Natal.' },
              { label: 'VISION', icon: <Eye className="w-8 h-8 text-fc-gold" />, text: 'To be Durban\'s most trusted and loved food destination — one meal at a time.' },
              { label: 'VALUES', icon: <Heart className="w-8 h-8 text-fc-gold" />, text: 'Integrity • Freshness • Community • Craft • Halaal Commitment' },
            ].map(({ label, icon, text }) => (
              <div key={label} className="glass-card p-8 text-center">
                <div className="mb-4 flex justify-center">{icon}</div>
                <p className="font-label font-700 text-fc-gold tracking-[3px] text-sm mb-4">{label}</p>
                <p className="font-body text-fc-text-light leading-relaxed text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu prints gallery */}
      <section className="bg-fc-cream py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="font-display text-4xl sm:text-5xl text-fc-text-dark text-center mb-10">OUR FULL MENU AT A GLANCE</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {menuPrints.map((img, i) => (
              <div key={i} className="rounded-card overflow-hidden shadow-[var(--shadow-card)] cursor-pointer group" onClick={() => setLightbox(img)}>
                <img src={img} alt={`Food City Menu ${i + 1}`} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
            ))}
          </div>
          <p className="text-center font-body text-fc-text-light text-sm mt-6">Click any image to view full size</p>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="Menu" className="max-w-full max-h-full rounded-card object-contain" />
        </div>
      )}

      {/* Community */}
      <section className="bg-fc-dark py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.BOX} alt="" className="w-full h-full object-cover opacity-10" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-5xl text-white mb-6">PART OF THIS NEIGHBOURHOOD</h2>
          <p className="font-body text-fc-text-light text-xl leading-relaxed mb-8">
            We're part of this neighbourhood. We serve this neighbourhood. From Overport Drive to your table — this is home.
          </p>
          <Link to="/menu" className="inline-block bg-fc-red text-white font-heading font-700 px-8 py-4 rounded-pill hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)]">
            SEE OUR MENU
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}