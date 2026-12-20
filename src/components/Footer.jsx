import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Mail, Instagram, Facebook, Moon, Heart } from 'lucide-react';
import { IMAGES } from '@/lib/images';

function isOpenNow() {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const h = now.getHours();
  const m = now.getMinutes();
  const mins = h * 60 + m;

  if (day >= 1 && day <= 4) return mins >= 8*60 && mins < 19*60;
  if (day === 5) return (mins >= 8*60 && mins < 12*60) || (mins >= 13*60 && mins < 21*60);
  if (day === 6) return mins >= 8*60 && mins < 21*60;
  if (day === 0) return mins >= 10*60 && mins < 19*60;
  return false;
}

export default function Footer() {
  const [open, setOpen] = useState(isOpenNow());

  useEffect(() => {
    const interval = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(interval);
  }, []);

  const hours = [
    { day: 'Mon – Thu', time: '08:00 – 19:00' },
    { day: 'Friday', time: '08:00–12:00 | 13:00–21:00' },
    { day: 'Saturday', time: '08:00 – 21:00' },
    { day: 'Sunday', time: '10:00 – 19:00' },
  ];

  return (
    <footer className="bg-fc-black text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 — About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={IMAGES.LOGO} alt="Food City" className="w-14 h-14 rounded-full object-cover" />
              <div>
                <div className="font-display text-2xl text-white leading-tight">FOOD CITY</div>
                <div className="font-label text-fc-gold text-xs tracking-widest">OVERPORT</div>
              </div>
            </div>
            <p className="font-body text-fc-text-light text-sm leading-relaxed mb-4">
              Born in the heart of Overport, serving Durban's finest Halaal fast food since day one. Every recipe carries the soul of this city.
            </p>
            <div className="inline-flex items-center gap-2 border border-fc-gold/40 rounded-full px-3 py-1.5 mb-5">
              <span className="text-xs text-fc-gold font-label font-600 inline-flex items-center gap-1"><Moon className="w-3 h-3" /> HALAAL CERTIFIED</span>
            </div>
            <div className="flex gap-3">
              <a href="https://instagram.com/foodcityoverport" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-fc-red transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-fc-red transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://wa.me/27638338488" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-600 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="font-heading font-700 text-sm uppercase tracking-widest text-fc-gold mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[['/', 'Home'], ['/menu', 'Menu'], ['/order', 'Order Online'], ['/promotions', 'Promotions'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="font-body text-fc-text-light text-sm hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Hours */}
          <div>
            <h4 className="font-heading font-700 text-sm uppercase tracking-widest text-fc-gold mb-5">Opening Hours</h4>
            <div className="flex items-center gap-2 mb-4">
              <span className={`w-2 h-2 rounded-full ${open ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></span>
              <span className={`font-label font-600 text-sm ${open ? 'text-green-400' : 'text-red-400'}`}>
                {open ? 'WE\'RE OPEN NOW' : 'CURRENTLY CLOSED'}
              </span>
            </div>
            <ul className="space-y-2">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex justify-between gap-4">
                  <span className="font-body text-fc-text-light text-xs">{day}</span>
                  <span className="font-body text-white text-xs">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="font-heading font-700 text-sm uppercase tracking-widest text-fc-gold mb-5">Get In Touch</h4>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-fc-red flex-shrink-0 mt-0.5" />
                <span className="font-body text-fc-text-light text-sm">Sunway Centre, 65 Overport Drive, Essenwood, Durban, 4091</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-fc-red flex-shrink-0" />
                <a href="tel:0312087729" className="font-body text-fc-text-light text-sm hover:text-white">031 208 7729</a>
              </li>
              <li className="flex gap-3 items-center">
                <MessageCircle className="w-4 h-4 text-fc-red flex-shrink-0" />
                <a href="https://wa.me/27638338488" target="_blank" rel="noopener noreferrer" className="font-body text-fc-text-light text-sm hover:text-green-400">063 833 8488</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-fc-red flex-shrink-0" />
                <a href="mailto:foodcityoverport@gmail.com" className="font-body text-fc-text-light text-sm hover:text-white">foodcityoverport@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-fc-text-light text-xs text-center">
            © 2025 Food City Overport. All rights reserved. | Halaal Certified | Made with <Heart className="w-3 h-3 inline text-fc-red" /> in Durban
          </p>
          <div className="flex gap-4">
            <span className="font-label text-fc-text-light text-xs">@foodcityoverport</span>
          </div>
        </div>
      </div>
    </footer>
  );
}