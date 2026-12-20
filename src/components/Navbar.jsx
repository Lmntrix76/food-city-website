import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, X, Menu, LogIn, LogOut } from 'lucide-react';
import { useSimpleAuth } from '@/lib/SimpleAuth';
import { IMAGES } from '@/lib/images';
import { getCart, getCartCount } from '@/lib/cart';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useSimpleAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartBump, setCartBump] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateCart = () => {
      const count = getCartCount(getCart());
      setCartCount(count);
    };
    updateCart();
    window.addEventListener('fc-cart-update', updateCart);
    return () => window.removeEventListener('fc-cart-update', updateCart);
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setCartBump(true);
      setTimeout(() => setCartBump(false), 400);
    }
  }, [cartCount]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Menu', to: '/menu' },
    { label: 'Order Now', to: '/order' },
    { label: 'Promotions', to: '/promotions' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-fc-black/92 backdrop-blur-xl shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={IMAGES.LOGO} alt="Food City" className="h-11 w-11 rounded-full object-cover hover:scale-105 transition-transform" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-heading font-600 text-sm tracking-wide transition-colors ${location.pathname === link.to ? 'text-fc-red' : 'text-white hover:text-fc-gold'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link to="/order" className="relative">
              <div className={`relative ${cartBump ? 'scale-110' : 'scale-100'} transition-transform duration-200`}>
                <ShoppingCart className="text-white w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-fc-red text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold leading-none">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </div>
            </Link>
            {isAuthenticated ? (
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="hidden sm:flex items-center gap-1.5 text-white/80 hover:text-fc-gold font-heading font-600 text-sm transition-colors"
              >
                <LogOut className="w-4 h-4" /> LOGOUT
              </button>
            ) : (
              <>
                <Link
                  to="/register"
                  className="hidden sm:flex items-center gap-1.5 text-white/80 hover:text-fc-gold font-heading font-600 text-sm transition-colors"
                >
                  REGISTER
                </Link>
                <Link
                  to="/login"
                  className="hidden sm:flex items-center gap-1.5 text-white/80 hover:text-fc-gold font-heading font-600 text-sm transition-colors"
                >
                  <LogIn className="w-4 h-4" /> LOGIN
                </Link>
              </>
            )}
            <Link
              to="/order"
              className="hidden sm:flex items-center gap-1 bg-fc-red text-white font-heading font-700 text-sm px-5 py-2 rounded-pill hover:bg-fc-red-dark transition-all hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(200,16,46,0.4)]"
            >
              ORDER NOW
            </Link>
            <button
              className="lg:hidden text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-40 bg-fc-black transition-all duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-display text-5xl text-white hover:text-fc-red transition-colors"
              style={{ transitionDelay: mobileOpen ? `${i * 60}ms` : '0ms', opacity: mobileOpen ? 1 : 0, transform: mobileOpen ? 'translateX(0)' : 'translateX(60px)', transition: 'opacity 0.3s, transform 0.3s' }}
            >
              {link.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="font-display text-3xl text-white/80 hover:text-fc-red transition-colors"
            >
              LOGOUT
            </button>
          ) : (
            <>
              <Link
                to="/register"
                className="font-display text-3xl text-white hover:text-fc-red transition-colors"
              >
                REGISTER
              </Link>
              <Link
                to="/login"
                className="font-display text-3xl text-white hover:text-fc-red transition-colors"
              >
                LOGIN
              </Link>
            </>
          )}
          <Link
            to="/order"
            className="mt-4 bg-fc-red text-white font-heading font-700 px-8 py-3 rounded-pill text-lg"
          >
            ORDER NOW →
          </Link>
        </div>
      </div>
    </>
  );
}