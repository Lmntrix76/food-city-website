import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, X, Heart } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FoodCard from '@/components/FoodCard';
import CartSidebar from '@/components/CartSidebar';
import { MENU_ITEMS, CATEGORIES } from '@/lib/menuData';
import { getFavourites } from '@/lib/cart';

export default function Menu() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCat = urlParams.get('cat') || 'All';

  const [category, setCategory] = useState(CATEGORIES.includes(initialCat) ? initialCat : 'All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [cartOpen, setCartOpen] = useState(false);
  const [showFavsOnly, setShowFavsOnly] = useState(false);
  const [favs, setFavs] = useState(getFavourites());

  useEffect(() => {
    const update = () => setFavs(getFavourites());
    window.addEventListener('fc-cart-update', update);
    return () => window.removeEventListener('fc-cart-update', update);
  }, []);

  const filtered = useMemo(() => {
    let items = [...MENU_ITEMS];
    if (category !== 'All') items = items.filter(i => i.category === category);
    if (search) items = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()));
    if (showFavsOnly) items = items.filter(i => favs.includes(i.id));
    if (sort === 'popular') items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.reviews - a.reviews);
    else if (sort === 'price-low') items.sort((a, b) => a.price - b.price);
    else if (sort === 'price-high') items.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [category, search, sort, showFavsOnly, favs]);

  return (
    <div className="min-h-screen bg-fc-cream">
      <Navbar />
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Hero */}
      <div className="bg-fc-black pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h1 className="font-display text-5xl sm:text-7xl text-white mb-2">THE MENU</h1>
          <p className="font-body text-fc-text-light">Every flavour. Every craving. One place.</p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-16 z-30 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3">
          {/* Search + Sort row */}
          <div className="flex gap-3 mb-3">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fc-text-light" />
              <input
                type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-pill focus:outline-none focus:border-fc-red font-body"
              />
              {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="w-3 h-3 text-fc-text-light" /></button>}
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="border border-gray-200 rounded-pill px-4 py-2 text-sm font-body focus:outline-none focus:border-fc-red">
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
            </select>
            <button
              onClick={() => setShowFavsOnly(!showFavsOnly)}
              className={`flex items-center gap-2 px-4 py-2 rounded-pill text-sm font-heading font-600 border transition-colors ${showFavsOnly ? 'bg-fc-red border-fc-red text-white' : 'border-gray-200 text-fc-text-mid'}`}
            >
              <Heart className={`w-4 h-4 ${showFavsOnly ? 'fill-white' : ''}`} /> Favourites
            </button>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`flex-shrink-0 font-label font-600 text-sm px-4 py-1.5 rounded-full transition-colors ${category === cat ? 'bg-fc-red text-white' : 'bg-gray-100 text-fc-text-dark hover:bg-gray-200'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu grid */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-10">
        {/* Favourites banner */}
        {showFavsOnly && favs.length === 0 && (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="font-heading font-600 text-fc-text-mid text-lg">No favourites yet</p>
            <p className="font-body text-fc-text-light text-sm mt-2">Tap the heart on any item to save it here</p>
          </div>
        )}

        {filtered.length === 0 && !showFavsOnly ? (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="font-heading font-600 text-fc-text-mid text-lg">No items found</p>
            <p className="font-body text-fc-text-light text-sm mt-2">Try a different search or category</p>
          </div>
        ) : (
          <>
            {category !== 'All' && <h2 className="font-display text-3xl text-fc-text-dark mb-6">{category.toUpperCase()}</h2>}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map(item => (
                <FoodCard key={item.id} item={item} onAddToCart={() => setCartOpen(true)} />
              ))}
            </div>
            <p className="font-body text-fc-text-light text-xs text-center mt-8">{filtered.length} items shown</p>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}