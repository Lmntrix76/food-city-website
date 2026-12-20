import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Star, ArrowRight, Instagram, Flame, Leaf, Circle, Moon, Sprout, MapPin, ChefHat, PartyPopper } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FoodCard from '@/components/FoodCard';
import CartSidebar from '@/components/CartSidebar';
import { IMAGES } from '@/lib/images';
import { MENU_ITEMS } from '@/lib/menuData';

// Intro overlay
function IntroOverlay({ onDone }) {
  const [phase, setPhase] = useState('in'); // 'in' | 'hold' | 'out'

  useEffect(() => {
    if (localStorage.getItem('fc_intro_seen')) { onDone(); return; }
    const t1 = setTimeout(() => setPhase('hold'), 700);
    const t2 = setTimeout(() => setPhase('out'), 1400);
    const t3 = setTimeout(() => { localStorage.setItem('fc_intro_seen', '1'); onDone(); }, 2200);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  if (phase === 'out') return (
    <div className="fixed inset-0 z-[99999] bg-fc-black transition-transform duration-500 ease-in-out" style={{ transform: 'translateY(-100%)' }} />
  );

  return (
    <div className="fixed inset-0 z-[99999] bg-fc-black flex items-center justify-center">
      <img
        src={IMAGES.LOGO}
        alt="Food City"
        className="w-28 h-28 rounded-full object-cover transition-all duration-700"
        style={{ transform: phase === 'in' ? 'scale(0.6)' : 'scale(1)', opacity: phase === 'in' ? 0 : 1 }}
      />
    </div>
  );
}

// Animated counter
function Counter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const dur = 1800;
        const start = performance.now();
        const tick = (now) => {
          const pct = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - pct, 4);
          setVal(Math.floor(ease * target));
          if (pct < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

// Scroll animation hook
function useScrollAnimate() {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('animated');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-animate]').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

const FEATURED = [
  { ...MENU_ITEMS.find(i => i.id === 'super-smash') },
  { ...MENU_ITEMS.find(i => i.id === 'steak-supreme-pizza') },
  { ...MENU_ITEMS.find(i => i.id === 'mutton-bunny') },
  { ...MENU_ITEMS.find(i => i.id === 'wings') },
  { ...MENU_ITEMS.find(i => i.id === 'steak-gatsby') },
  { ...MENU_ITEMS.find(i => i.id === 'jalapeno-smasher') },
  { ...MENU_ITEMS.find(i => i.id === 'large-fries') },
  { ...MENU_ITEMS.find(i => i.id === 'philly-steak-wrap') },
].filter(Boolean);

const REVIEWS = [
  { name: 'Yusuf M.', loc: 'Overport', stars: 5, text: 'The O.G. Burger is hands down the best smash burger in Durban. That sauce hits different every time.' },
  { name: 'Fatima A.', loc: 'Westville', stars: 5, text: 'Bunny chow so good I drove from Westville. Worth every kilometre.' },
  { name: 'Riyaad H.', loc: 'Phoenix', stars: 5, text: 'Pizza arrived hot and fresh. The Steak Supreme is an absolute unit. Will be ordering again.' },
  { name: 'Shaheema K.', loc: 'Chatsworth', stars: 5, text: 'Best wings I\'ve had in Durban. Crispy on the outside, juicy inside.' },
  { name: 'Omar F.', loc: 'Overport', stars: 5, text: 'Family of six, everyone ordered different things, everyone was happy. Food City never disappoints.' },
];

const CATEGORIES_HOME = [
  { name: 'Smash Burgers', image: IMAGES.OG_BURGER, count: 6 },
  { name: 'Pizza', image: IMAGES.PIZZA_01, count: 11 },
  { name: 'Bunny Chow', image: IMAGES.BUNNY_01, count: 4 },
  { name: 'Wings', image: IMAGES.WINGS_01, count: 1 },
  { name: 'Wraps', image: IMAGES.WRAP_01, count: 2 },
  { name: 'Shawarmas', image: IMAGES.SHAWARMA_01, count: 2 },
  { name: 'Gatsbys', image: IMAGES.GATSBY_01, count: 3 },
  { name: 'Sandwiches', image: IMAGES.SANDWICH_01, count: 4 },
];

export default function Home() {
  const [showIntro, setShowIntro] = useState(!localStorage.getItem('fc_intro_seen'));
  const [cartOpen, setCartOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subDone, setSubDone] = useState(false);
  const heroRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useScrollAnimate();

  // Parallax
  useEffect(() => {
    const handleParallax = () => {
      if (heroRef.current) {
        const y = window.scrollY;
        heroRef.current.style.transform = `translateY(${y * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', handleParallax, { passive: true });
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  // 3D tilt
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setTilt({ x: x * 10, y: y * 10 });
  };

  const handleSub = (e) => {
    e.preventDefault();
    if (email) { setSubDone(true); setEmail(''); }
  };

  return (
    <div className="min-h-screen bg-fc-black">
      {showIntro && <IntroOverlay onDone={() => setShowIntro(false)} />}
      <Navbar />
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-fc-black" onMouseMove={handleMouseMove}>
        {/* Particle bg */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute rounded-full bg-fc-red/20"
              style={{
                width: `${Math.random() * 4 + 2}px`, height: `${Math.random() * 4 + 2}px`,
                left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite`
              }} />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 pt-20 pb-16 w-full">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
            {/* Left */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 border border-fc-red/40 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="font-label font-600 text-white/80 text-xs tracking-widest">HALAAL CERTIFIED • DURBAN'S FINEST</span>
              </div>

              <h1 className="font-display text-[72px] sm:text-[96px] leading-none text-white mb-2">
                DURBAN'S<br />
                <span className="text-fc-red draw-underline">PREMIUM</span><br />
                FAST FOOD<br />
                EXPERIENCE
              </h1>

              <p className="font-body text-fc-text-light text-lg mt-4 mb-8 max-w-md">
                Authentic Durban flavours. Freshly prepared. Unforgettable.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link to="/order" className="bg-fc-red text-white font-heading font-700 px-8 py-4 rounded-pill hover:bg-fc-red-dark transition-all hover:-translate-y-1 shadow-[var(--shadow-red)] text-base">
                  ORDER NOW →
                </Link>
                <Link to="/menu" className="border border-white/40 text-white font-heading font-700 px-8 py-4 rounded-pill hover:border-white hover:bg-white/5 transition-all text-base">
                  EXPLORE MENU
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-fc-gold text-fc-gold" />)}</div>
                  <span className="font-body text-fc-text-light text-sm">4.9 Rating</span>
                </div>
                <span className="text-fc-text-light">•</span>
                <span className="font-body text-fc-text-light text-sm">5,000+ Happy Customers</span>
                <span className="text-fc-text-light">•</span>
                <span className="font-body text-fc-text-light text-sm">Est. Overport, Durban</span>
              </div>
            </div>

            {/* Right — hero food image */}
            <div className="lg:col-span-2 relative flex items-center justify-center" onMouseMove={handleMouseMove}>
              {/* Blob */}
              <div className="absolute w-72 h-72 bg-fc-red/20 blob-morph" style={{ zIndex: 0 }} />
              {/* Image */}
              <div
                className="relative float-animation"
                style={{ transform: `perspective(800px) rotateX(${-tilt.y * 0.008 * 10}deg) rotateY(${tilt.x * 0.008 * 10}deg)`, zIndex: 1 }}
              >
                <img
                  src={IMAGES.OG_BURGER}
                  alt="O.G. Burger — Food City Overport"
                  className="w-72 h-72 sm:w-96 sm:h-96 object-cover rounded-full shadow-[var(--shadow-float)]"
                />
                {/* Badges */}
                <div className="absolute top-4 left-0 bg-white text-fc-red font-label font-700 text-xs px-3 py-1.5 rounded-full shadow-lg inline-flex items-center gap-1">
                  <Flame className="w-3 h-3" /> HALAAL
                </div>
                <div className="absolute bottom-4 right-0 bg-fc-gold text-fc-black font-price font-700 px-3 py-1.5 rounded-full shadow-lg text-sm">
                  FROM R80
                </div>
                <div className="absolute top-1/2 -right-8 -rotate-90 font-label font-600 text-white/40 text-xs tracking-[0.3em] whitespace-nowrap hidden lg:block">
                  SMASH BURGERS
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 bounce-slow">
          <ChevronDown className="w-6 h-6 text-white/40" />
        </div>
      </section>

      {/* ===== TICKER ===== */}
      <div className="bg-fc-red-dark overflow-hidden py-3">
        <div className="marquee-track inline-flex gap-8 whitespace-nowrap">
          {[...Array(2)].map((_, ri) => (
            <span key={ri} className="inline-flex gap-8">
              {['★ SMASH BURGERS', 'BUNNY CHOW', 'FRESH PIZZA', 'WINGS', 'SHAWARMAS', 'GATSBY', 'WRAPS', 'HALAAL CERTIFIED', "DURBAN'S FINEST ★"].map((t, i) => (
                <span key={i} className="font-label font-600 text-white text-sm tracking-widest">{t} &nbsp;•&nbsp;</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ===== CATEGORIES ===== */}
      <section className="bg-fc-cream py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12" data-animate="fade-up">
            <h2 className="font-display text-5xl sm:text-6xl text-fc-text-dark mb-3">WHAT ARE YOU CRAVING?</h2>
            <p className="font-body text-fc-text-mid text-lg">Eight ways to eat. One address.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" data-animate="stagger">
            {CATEGORIES_HOME.map(cat => (
              <Link key={cat.name} to={`/menu?cat=${encodeURIComponent(cat.name)}`}
                className="group relative rounded-card overflow-hidden aspect-square cursor-pointer">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                  <p className="font-label font-700 text-white text-lg sm:text-xl group-hover:-translate-y-1 transition-transform">{cat.name}</p>
                  <p className="font-body text-white/60 text-xs">{cat.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OG BURGER SPOTLIGHT ===== */}
      <section className="bg-fc-dark py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative flex items-center justify-center" data-animate="fade-right">
              <div className="absolute w-64 h-64 rounded-full bg-fc-red/10 blur-3xl" />
              <img src={IMAGES.OG_BURGER} alt="The O.G. Burger" className="relative w-72 h-72 sm:w-[480px] sm:h-[480px] object-cover rounded-full float-animation shadow-[var(--shadow-red)]" loading="lazy" />
            </div>
            <div data-animate="fade-left">
              <p className="font-label font-600 text-fc-gold tracking-[4px] text-sm mb-3">BESTSELLER</p>
              <h2 className="font-display text-5xl sm:text-7xl text-white mb-4">THE O.G. BURGER</h2>
              <p className="font-body text-fc-text-light text-lg leading-relaxed mb-6">
                Double smash patty, American cheese, our secret smash sauce, crispy lettuce, fresh tomato. The one that started it all.
              </p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="font-price font-700 text-fc-gold text-5xl">R100</span>
                <span className="font-body text-fc-text-light text-sm">incl. fries</span>
              </div>
              <Link to="/order" className="inline-block bg-fc-red text-white font-heading font-700 px-8 py-4 rounded-pill hover:bg-fc-red-dark transition-all shadow-[var(--shadow-red)] mb-6">
                ADD TO CART
              </Link>
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: <Circle className="w-3 h-3 fill-fc-gold text-fc-gold" />, label: 'Double Cheese' },
                  { icon: <Leaf className="w-3 h-3 text-green-400" />, label: 'Fresh Lettuce' },
                  { icon: <Circle className="w-3 h-3 fill-fc-red text-fc-red" />, label: 'Tomato' },
                  { icon: <Flame className="w-3 h-3 text-fc-red" />, label: 'Smash Sauce' },
                ].map(tag => (
                  <span key={tag.label} className="inline-flex items-center gap-1.5 border border-white/20 text-white/70 font-label text-xs px-3 py-1.5 rounded-full">{tag.icon}{tag.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED MEALS ===== */}
      <section className="bg-fc-cream py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-end justify-between mb-10" data-animate="fade-up">
            <div>
              <h2 className="font-heading font-800 text-3xl sm:text-4xl text-fc-text-dark">THIS WEEK'S FAVOURITES</h2>
              <p className="font-body text-fc-text-mid mt-2">The dishes our customers keep coming back for.</p>
            </div>
            <Link to="/menu" className="hidden sm:flex items-center gap-2 font-heading font-700 text-fc-red hover:gap-3 transition-all text-sm">
              See All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4" data-animate="stagger">
            {FEATURED.map(item => (
              <FoodCard key={item.id} item={item} onAddToCart={() => setCartOpen(true)} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link to="/menu" className="inline-flex items-center gap-2 text-fc-red font-heading font-700 text-sm">
              See All Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PROMOTIONS PREVIEW ===== */}
      <section className="bg-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12" data-animate="fade-up">
            <h2 className="font-display text-5xl sm:text-6xl text-fc-red">DEALS YOU CAN'T IGNORE</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6" data-animate="stagger">
            {/* Large left card */}
            <div className="lg:row-span-2 rounded-fc-large overflow-hidden relative group cursor-pointer">
              <img src={IMAGES.DOUBLE_DEAL_03} alt="Double Deal" className="w-full h-full object-cover min-h-[300px] group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="shimmer relative overflow-hidden bg-fc-red text-white font-label font-700 text-xs px-3 py-1.5 rounded-full">DOUBLE DEAL</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading font-800 text-white text-xl mb-1">TWO Chicken Shawarmas</h3>
                <p className="font-price font-700 text-fc-gold text-3xl mb-3">R120</p>
                <Link to="/order" className="inline-block bg-white text-fc-red font-heading font-700 text-sm px-5 py-2.5 rounded-pill hover:bg-fc-red hover:text-white transition-colors">
                  GRAB THIS DEAL →
                </Link>
              </div>
            </div>
            {/* Right top */}
            <div className="lg:col-span-2 rounded-fc-large overflow-hidden relative group cursor-pointer h-64">
              <img src={IMAGES.DOUBLE_DEAL_04} alt="Double Deal 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="bg-fc-gold text-fc-black font-label font-700 text-xs px-3 py-1.5 rounded-full">LIMITED TIME</span>
              </div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-heading font-800 text-white text-lg mb-1">TWO Steak Shawarmas</h3>
                <p className="font-price font-700 text-fc-gold text-2xl mb-2">R140</p>
                <Link to="/order" className="inline-block bg-fc-red text-white font-heading font-700 text-xs px-4 py-2 rounded-pill">ORDER NOW →</Link>
              </div>
            </div>
            {/* Right bottom */}
            <div className="lg:col-span-2 rounded-fc-large overflow-hidden relative group cursor-pointer h-64">
              <img src={IMAGES.TENDERS_DEAL} alt="Tenders Deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="bg-fc-orange text-white font-label font-700 text-xs px-3 py-1.5 rounded-full">MEAL DEAL</span>
              </div>
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="font-heading font-800 text-white text-lg mb-1">6 Spicy Tenders + Fries + Sauce</h3>
                <p className="font-price font-700 text-fc-gold text-2xl mb-2">R85</p>
                <Link to="/order" className="inline-block bg-fc-red text-white font-heading font-700 text-xs px-4 py-2 rounded-pill">ORDER NOW →</Link>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/promotions" className="font-heading font-700 text-fc-red hover:text-fc-red-dark transition-colors inline-flex items-center gap-2">
              SEE ALL PROMOTIONS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY FOOD CITY ===== */}
      <section className="bg-fc-black py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="font-display text-5xl sm:text-6xl text-white text-center mb-14" data-animate="fade-up">
            THE FOOD CITY DIFFERENCE
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-animate="stagger">
            {[
              { num: '01', icon: <Moon className="w-8 h-8 text-fc-gold" />, title: 'HALAAL CERTIFIED', desc: 'Every single item on our menu is 100% Halaal certified. No compromises.' },
              { num: '02', icon: <Sprout className="w-8 h-8 text-fc-gold" />, title: 'FRESH DAILY', desc: 'Ingredients prepared fresh every morning. No frozen shortcuts.' },
              { num: '03', icon: <MapPin className="w-8 h-8 text-fc-gold" />, title: 'DURBAN ROOTS', desc: 'Born in Overport. Every recipe carries the soul of Durban cuisine.' },
              { num: '04', icon: <ChefHat className="w-8 h-8 text-fc-gold" />, title: 'MADE TO ORDER', desc: 'Nothing sits under a heat lamp. Your order is made when you place it.' },
            ].map(card => (
              <div key={card.num} className="glass-card p-6 relative overflow-hidden">
                <div className="absolute top-2 right-3 font-display text-[80px] text-white/5 leading-none pointer-events-none select-none">
                  {card.num}
                </div>
                <div className="mb-4">{card.icon}</div>
                <h3 className="font-label font-700 text-fc-gold text-sm tracking-widest mb-3">{card.title}</h3>
                <p className="font-body text-fc-text-light text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="bg-fc-cream py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-10" data-animate="fade-up">
            <h2 className="font-heading font-800 text-3xl sm:text-4xl text-fc-text-dark mb-2">STRAIGHT FROM THE KITCHEN</h2>
            <p className="font-body text-fc-text-mid">Real food. Real photos. No studio fakery.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" data-animate="stagger">
            <div className="col-span-2 row-span-2 group relative rounded-card overflow-hidden aspect-square sm:aspect-auto">
              <img src={IMAGES.PIZZA_FULL} alt="Pizza" className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 min-h-[200px]" loading="lazy" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="text-white font-heading font-700">Fully Loaded Pizza</span>
              </div>
            </div>
            {[
              [IMAGES.WINGS_01, 'Wings'],
              [IMAGES.FRIES_02, 'Loaded Fries'],
              [IMAGES.TENDERS_SAUCE, 'Tenders'],
              [IMAGES.PIZZA_02, 'Veg Supreme'],
              [IMAGES.SMASH_CARD, 'Smash Collection'],
              [IMAGES.BUNNY_01, 'Bunny Chow'],
            ].map(([img, name], i) => (
              <div key={i} className="group relative rounded-card overflow-hidden aspect-square">
                <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white font-body text-xs font-600">{name}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="https://instagram.com/foodcityoverport" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-heading font-700 text-fc-text-mid hover:text-fc-red transition-colors text-sm">
              <Instagram className="w-5 h-5" /> Follow us on Instagram @foodcityoverport
            </a>
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="bg-fc-cream py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="text-center mb-12" data-animate="fade-up">
            <h2 className="font-display text-5xl sm:text-6xl text-fc-red">WHAT DURBAN SAYS</h2>
            <p className="font-body text-fc-text-mid mt-2">Real customers. Real reviews.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-animate="stagger">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-white rounded-card p-6 shadow-[var(--shadow-card)] relative">
                <div className="absolute top-4 right-6 font-display text-[80px] text-fc-red/10 leading-none pointer-events-none select-none">"</div>
                <div className="flex mb-3">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-fc-gold text-fc-gold" />)}
                </div>
                <p className="font-body text-fc-text-dark text-sm leading-relaxed mb-4">"{r.text}"</p>
                <p className="font-heading font-600 text-fc-text-dark text-sm">— {r.name}, <span className="text-fc-text-light font-normal">{r.loc}</span></p>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center" data-animate="stagger">
            {[
              { val: 5000, suffix: '+', label: 'Customers' },
              { val: 4.9, suffix: '★', label: 'Rating' },
              { val: 8, suffix: '+', label: 'Years' },
              { val: 100, suffix: '%', label: 'Halaal' },
            ].map(stat => (
              <div key={stat.label} className="bg-white rounded-card p-6 shadow-[var(--shadow-card)]">
                <div className="font-display text-4xl text-fc-red mb-1">
                  <Counter target={typeof stat.val === 'number' && Number.isInteger(stat.val) ? stat.val : stat.val * 10} />{stat.suffix === '★' ? '★' : stat.suffix}
                </div>
                <p className="font-label font-600 text-fc-text-mid text-sm tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="relative bg-fc-dark py-20 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-fc-red/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div data-animate="fade-right">
              <p className="font-label font-600 text-fc-gold tracking-[4px] text-sm mb-3">GET THE GOODS</p>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">DEALS. DROPS. NEW MENU ITEMS.</h2>
              <p className="font-body text-fc-text-light leading-relaxed">Be first to know when new items drop and exclusive offers go live.</p>
            </div>
            <div data-animate="fade-left">
              {subDone ? (
                <div className="bg-green-500/10 border border-green-500/30 rounded-card p-6 text-center">
                  <p className="font-heading font-700 text-green-400 text-lg inline-flex items-center gap-2">You're on the list! <PartyPopper className="w-5 h-5" /></p>
                  <p className="font-body text-fc-text-light text-sm mt-2">We'll be in touch with the good stuff.</p>
                </div>
              ) : (
                <form onSubmit={handleSub} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="Your email address"
                    required
                    className="flex-1 bg-white/5 border border-white/20 rounded-pill px-5 py-3.5 text-white placeholder-white/40 font-body text-sm focus:outline-none focus:border-fc-red transition-colors"
                  />
                  <button type="submit" className="bg-fc-red text-white font-heading font-700 px-6 py-3.5 rounded-pill hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)] whitespace-nowrap text-sm">
                    SUBSCRIBE →
                  </button>
                </form>
              )}
              <p className="font-body text-fc-text-light text-xs mt-3">No spam. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}