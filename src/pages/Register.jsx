import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, UserPlus, ArrowLeft } from 'lucide-react';
import { useSimpleAuth } from '@/lib/SimpleAuth';
import { IMAGES } from '@/lib/images';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useSimpleAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      register(email);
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
              <UserPlus className="w-7 h-7 text-fc-red" />
            </div>
            <h1 className="font-display text-4xl text-white mb-2">CREATE ACCOUNT</h1>
            <p className="font-body text-fc-text-light text-sm">Sign up to start ordering</p>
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
            <div>
              <label className="block font-label text-fc-gold text-xs tracking-widest mb-2">CONFIRM PASSWORD</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-fc-text-light" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <p className="text-center font-body text-fc-text-light text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-fc-gold font-600 hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}