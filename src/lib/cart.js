// Cart management via localStorage

export const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem('fc_cart') || '[]');
  } catch {
    return [];
  }
};

export const saveCart = (cart) => {
  localStorage.setItem('fc_cart', JSON.stringify(cart));
};

export const addToCart = (item) => {
  const cart = getCart();
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart(cart);
  return cart;
};

export const removeFromCart = (id) => {
  const cart = getCart().filter(c => c.id !== id);
  saveCart(cart);
  return cart;
};

export const updateQty = (id, qty) => {
  const cart = getCart();
  const item = cart.find(c => c.id === id);
  if (item) {
    if (qty <= 0) return removeFromCart(id);
    item.qty = qty;
  }
  saveCart(cart);
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem('fc_cart');
  return [];
};

export const getCartTotal = (cart) => {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
};

export const getCartCount = (cart) => {
  return cart.reduce((sum, item) => sum + item.qty, 0);
};

// Favourites
export const getFavourites = () => {
  try {
    return JSON.parse(localStorage.getItem('fc_favourites') || '[]');
  } catch {
    return [];
  }
};

export const toggleFavourite = (id) => {
  const favs = getFavourites();
  const idx = favs.indexOf(id);
  if (idx > -1) {
    favs.splice(idx, 1);
  } else {
    favs.push(id);
  }
  localStorage.setItem('fc_favourites', JSON.stringify(favs));
  return favs;
};