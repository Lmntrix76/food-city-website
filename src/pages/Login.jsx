import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';
import { useSimpleAuth } from '@/lib/SimpleAuth';
import { IMAGES } from '@/lib/images';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useSimpleAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(email);
      navigate('/order');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-fc-black flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-5">
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm font-heading">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>
        <div className="flex items-center gap-2">
          <img src={IMAGES.LOGO} alt="Food City" className="w-10 h-10 rounded-full" />
          <div>
            <div className="font-display text-lg text-white leading-none">FOOD CITY</div>
            <div className="font-label text-fc-gold text-[10px] tracking-widest">OVERPORT</div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-fc-red/20 mb-4">
              <LogIn className="w-7 h-7 text-fc-red" />
            </div>
            <h1 className="font-display text-4xl text-white mb-2">WELCOME BACK</h1>
            <p className="font-body text-fc-text-light text-sm">Log in to place your order</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-fc-red/10 border border-fc-red/30 text-fc-red text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-label text-fc-gold text-xs tracking-widest mb-2">EMAIL</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-fc-text-light" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-fc-dark border border-white/10 rounded-pill pl-11 pr-4 py-3 text-white placeholder:text-fc-text-light/50 focus:border-fc-red focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block font-label text-fc-gold text-xs tracking-widest mb-2">PASSWORD</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-fc-text-light" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-fc-dark border border-white/10 rounded-pill pl-11 pr-4 py-3 text-white placeholder:text-fc-text-light/50 focus:border-fc-red focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-fc-red text-white font-heading font-700 py-3.5 rounded-pill hover:bg-fc-red-dark transition-colors shadow-[var(--shadow-red)] disabled:opacity-60"
            >
              {loading ? 'LOGGING IN...' : 'LOG IN'}
            </button>
          </form>

          <p className="text-center font-body text-fc-text-light text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-fc-gold font-600 hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}