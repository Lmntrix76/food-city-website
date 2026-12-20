import React, { useState } from 'react';
import { Heart, Star, Plus, Flame } from 'lucide-react';
import { addToCart, toggleFavourite, getFavourites } from '@/lib/cart';

export default function FoodCard({ item, onAddToCart }) {
  const [favs, setFavs] = useState(getFavourites());
  const [added, setAdded] = useState(false);
  const isFav = favs.includes(item.id);

  const handleFav = (e) => {
    e.stopPropagation();
    const newFavs = toggleFavourite(item.id);
    setFavs([...newFavs]);
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart({ id: item.id, name: item.name, price: item.price, image: item.image });
    window.dispatchEvent(new Event('fc-cart-update'));
    setAdded(true);
    setTimeout(() => setAdded(false), 800);
    if (onAddToCart) onAddToCart(item);
  };

  return (
    <div className="group bg-white rounded-card overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] hover:-translate-y-2 transition-all duration-300 cursor-pointer">
      {/* Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Popular badge */}
        {item.popular && (
          <div className="absolute top-3 left-3 bg-fc-red text-white font-label font-600 text-xs px-2 py-1 rounded-full inline-flex items-center gap-1">
            <Flame className="w-3 h-3" /> Popular
          </div>
        )}
        {/* Heart */}
        <button
          onClick={handleFav}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-fc-red text-fc-red' : 'text-fc-text-light'}`} />
        </button>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Category */}
        <span className="inline-block bg-fc-red/10 text-fc-red border border-fc-red/20 rounded-full font-label font-600 text-xs px-3 py-1 mb-2">
          {item.category}
        </span>

        {/* Name */}
        <h3 className="font-heading font-700 text-fc-text-dark text-base leading-tight mb-1">
          {item.name}
        </h3>

        {/* Description */}
        <p className="font-body text-fc-text-light text-xs leading-relaxed line-clamp-2 mb-3">
          {item.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[1,2,3,4,5].map(s => (
            <Star key={s} className={`w-3 h-3 ${s <= Math.floor(item.rating) ? 'fill-fc-gold text-fc-gold' : 'text-gray-200'}`} />
          ))}
          <span className="text-xs text-fc-text-light ml-1">{item.rating} ({item.reviews})</span>
        </div>

        {/* Price + Add */}
        <div className="flex items-center justify-between">
          <span className="font-price font-700 text-fc-red text-xl">R{item.price}</span>
          <button
            onClick={handleAdd}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${added ? 'bg-green-500 scale-90' : 'bg-fc-red hover:bg-fc-red-dark hover:scale-110 shadow-[var(--shadow-red)]'}`}
          >
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}