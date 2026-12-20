import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Mail, MapPin, ChevronDown, ChevronUp, CheckCircle, Instagram } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function isOpenNow() {
  const now = new Date(); const day = now.getDay();
  const h = now.getHours(); const m = now.getMinutes(); const mins = h * 60 + m;
  if (day >= 1 && day <= 4) return mins >= 8*60 && mins < 19*60;
  if (day === 5) return (mins >= 8*60 && mins < 12*60) || (mins >= 13*60 && mins < 21*60);
  if (day === 6) return mins >= 8*60 && mins < 21*60;
  if (day === 0) return mins >= 10*60 && mins < 19*60;
  return false;
}

const FAQS = [
  { q: 'Is all your food Halaal certified?', a: 'Yes. Every single item on our menu is 100% Halaal certified. No exceptions.' },
  { q: 'Do you offer delivery?', a: 'Yes, we offer delivery within selected Durban areas. Select delivery when ordering online.' },
  { q: 'Can I order via WhatsApp?', a: 'Absolutely. WhatsApp us on 063 833 8488 and we\'ll take your order directly.' },
  { q: 'Do you cater for events?', a: 'Yes! Contact us via email or phone to discuss catering requirements.' },
  { q: 'What are your busiest hours?', a: 'Typically 12:00–14:00 and 18:00–20:00. For fastest service, order during off-peak times.' },
  { q: 'Is parking available?', a: 'Yes, parking is available at Sunway Centre.' },
  { q: 'Do you have combo deals?', a: 'Yes! Check our Promotions page for current combo and meal deals.' },
];

const HOURS = [
  { day: 'Monday', dayNum: 1, time: '08:00 – 19:00' },
  { day: 'Tuesday', dayNum: 2, time: '08:00 – 19:00' },
  { day: 'Wednesday', dayNum: 3, time: '08:00 – 19:00' },
  { day: 'Thursday', dayNum: 4, time: '08:00 – 19:00' },
  { day: 'Friday', dayNum: 5, time: '08:00–12:00 | 13:00–21:00' },
  { day: 'Saturday', dayNum: 6, time: '08:00 – 21:00' },
  { day: 'Sunday', dayNum: 0, time: '10:00 – 19:00' },
];

export default function Contact() {
  const [open, setOpen] = useState(isOpenNow());
  const [faqOpen, setFaqOpen] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const today = new Date().getDay();

  useEffect(() => {
    const id = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(id);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name) e.name = 'Name required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message) e.message = 'Message required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <div className="bg-fc-black pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h1 className="font-display text-6xl sm:text-9xl text-fc-red mb-3">LET'S TALK FOOD</h1>
          <p className="font-body text-fc-text-light text-lg">We're always here. Reach us any way you prefer.</p>
        </div>
      </div>

      {/* Contact grid */}
      <section className="bg-fc-cream py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {[
              { icon: <Phone className="w-8 h-8 text-fc-red" />, title: 'CALL US', line1: '031 208 7729', line2: 'We answer during trading hours', href: 'tel:0312087729', btn: null },
              { icon: <MessageCircle className="w-8 h-8 text-green-500" />, title: 'WHATSAPP', line1: '063 833 8488', line2: 'Fastest way to order or ask questions', href: 'https://wa.me/27638338488', btn: 'Chat on WhatsApp' },
              { icon: <Mail className="w-8 h-8 text-fc-red" />, title: 'EMAIL US', line1: 'foodcityoverport@gmail.com', line2: 'We respond within 24 hours', href: 'mailto:foodcityoverport@gmail.com', btn: null },
            ].map(card => (
              <div key={card.title} className="bg-white rounded-card p-8 shadow-[var(--shadow-card)] text-center">
                <div className="flex justify-center mb-4">{card.icon}</div>
                <p className="font-label font-700 text-fc-text-mid tracking-widest text-xs mb-3">{card.title}</p>
                <a href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  className="font-heading font-700 text-fc-text-dark text-lg block mb-1 hover:text-fc-red transition-colors">{card.line1}</a>
                <p className="font-body text-fc-text-light text-sm mb-4">{card.line2}</p>
                {card.btn && (
                  <a href={card.href} target="_blank" rel="noopener noreferrer"
                    className="inline-block bg-green-500 text-white font-heading font-700 px-5 py-2.5 rounded-pill text-sm hover:bg-green-600 transition-colors">
                    {card.btn}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Map + Hours */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div className="rounded-card overflow-hidden shadow-[var(--shadow-card)] h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3459.8!2d30.9839!3d-29.8478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef7a9e08c534e61%3A0x0!2s65+Overport+Dr%2C+Essenwood%2C+Durban%2C+4091!5e0!3m2!1sen!2sza!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Food City Overport Location"
              />
            </div>

            <div className="bg-white rounded-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-3 mb-6">
                <span className={`w-3 h-3 rounded-full ${open ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></span>
                <span className={`font-label font-700 tracking-widest text-sm ${open ? 'text-green-500' : 'text-red-500'}`}>
                  {open ? "WE'RE OPEN NOW" : "CURRENTLY CLOSED"}
                </span>
              </div>
              <h3 className="font-heading font-700 text-fc-text-dark mb-4">Opening Hours</h3>
              <div className="space-y-2">
                {HOURS.map(({ day, dayNum, time }) => (
                  <div key={day} className={`flex justify-between py-2 px-3 rounded-lg text-sm ${dayNum === today ? 'bg-fc-red/10 border border-fc-red/20' : ''}`}>
                    <div className="flex items-center gap-2">
                      <span className={`font-heading font-600 ${dayNum === today ? 'text-fc-red' : 'text-fc-text-dark'}`}>{day}</span>
                      {dayNum === today && <span className="bg-fc-red text-white font-label font-700 text-[10px] px-2 py-0.5 rounded-full">TODAY</span>}
                    </div>
                    <span className={`font-body ${dayNum === today ? 'text-fc-red font-600' : 'text-fc-text-mid'}`}>{time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-fc-text-light">
                <MapPin className="w-4 h-4 text-fc-red" />
                <span className="font-body text-xs">Sunway Centre, 65 Overport Drive, Essenwood, Durban 4091</span>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-4xl text-fc-text-dark text-center mb-8">SEND US A MESSAGE</h2>
            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-card p-10 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="font-heading font-700 text-green-700 text-xl mb-2">Message sent!</h3>
                <p className="font-body text-green-600">We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-card p-8 shadow-[var(--shadow-card)] space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[['name', 'Your Name', 'text'], ['email', 'Email Address', 'email']].map(([field, label, type]) => (
                    <div key={field}>
                      <label className="font-label font-600 text-fc-text-mid text-xs tracking-widest block mb-1">{label.toUpperCase()}</label>
                      <input type={type} value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                        className={`w-full border rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red transition-colors ${errors[field] ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
                    </div>
                  ))}
                </div>
                <div>
                  <label className="font-label font-600 text-fc-text-mid text-xs tracking-widest block mb-1">PHONE (OPTIONAL)</label>
                  <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full border border-gray-200 rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red" />
                </div>
                <div>
                  <label className="font-label font-600 text-fc-text-mid text-xs tracking-widest block mb-1">SUBJECT</label>
                  <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className="w-full border border-gray-200 rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red">
                    <option value="">Select a subject</option>
                    <option>Order Enquiry</option><option>Feedback</option><option>Catering</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-label font-600 text-fc-text-mid text-xs tracking-widest block mb-1">MESSAGE *</label>
                  <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={5}
                    className={`w-full border rounded-card px-4 py-3 font-body text-sm focus:outline-none focus:border-fc-red resize-none ${errors.message ? 'border-red-400' : 'border-gray-200'}`} />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>
                <button type="submit" className="w-full bg-fc-red text-white font-heading font-700 py-4 rounded-pill hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)]">
                  SEND MESSAGE →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-fc-black py-16">
        <div className="max-w-3xl mx-auto px-4 lg:px-6">
          <h2 className="font-display text-4xl sm:text-5xl text-white text-center mb-10">COMMON QUESTIONS</h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button className="w-full flex items-center justify-between px-6 py-4 text-left" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  <span className="font-heading font-600 text-white text-sm pr-4">{faq.q}</span>
                  {faqOpen === i ? <ChevronUp className="w-5 h-5 text-fc-gold flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-fc-text-light flex-shrink-0" />}
                </button>
                <div className={`faq-content ${faqOpen === i ? 'open' : ''}`}>
                  <p className="font-body text-fc-text-light text-sm px-6 pb-5 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social strip */}
      <section className="bg-fc-cream py-12">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="font-label font-600 text-fc-text-mid tracking-widest text-xs mb-6">FOLLOW OUR FOOD JOURNEY</p>
          <div className="flex items-center justify-center gap-8">
            {[
              { icon: <Instagram className="w-8 h-8" />, label: 'Instagram', handle: '@foodcityoverport', href: 'https://instagram.com/foodcityoverport' },
              { icon: <MessageCircle className="w-8 h-8" />, label: 'WhatsApp', handle: '063 833 8488', href: 'https://wa.me/27638338488' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 hover:text-fc-red transition-colors group">
                <span className="text-fc-red group-hover:scale-110 transition-transform">{s.icon}</span>
                <span className="font-heading font-700 text-fc-text-dark text-sm">{s.label}</span>
                <span className="font-body text-fc-text-light text-xs">{s.handle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}