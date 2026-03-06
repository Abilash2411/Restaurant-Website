import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/admin');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
          alt="Restaurant"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark-900/60" />
        <div className="absolute inset-0 bg-dark-900/40" />
        <div className="absolute bottom-12 left-12">
          <div className="flex flex-col leading-none mb-4">
            <span className="font-display text-4xl text-gold tracking-wider">Maison</span>
            <span className="font-display text-sm text-cream/50 tracking-[0.3em] -mt-1">ÉLARA</span>
          </div>
          <p className="text-cream/50 font-body font-light text-sm max-w-xs">
            Admin portal — manage your restaurant with elegance.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-[480px] flex items-center justify-center p-12 bg-dark-900">
        <div className="w-full max-w-sm">
          {/* Logo (mobile) */}
          <div className="lg:hidden flex flex-col leading-none mb-12 text-center">
            <span className="font-display text-3xl text-gold tracking-wider">Maison</span>
            <span className="font-display text-xs text-cream/40 tracking-[0.3em] -mt-1">ÉLARA</span>
          </div>

          <div className="mb-10">
            <p className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-3">
              Admin Portal
            </p>
            <h1 className="font-display text-4xl text-cream">Welcome Back</h1>
            <div className="w-12 h-px bg-gold mt-4" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                Email Address
              </label>
              <div className="relative">
                <FiMail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="admin@restaurant.com"
                  className="input-field pl-9"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label className="block font-body font-light text-xs tracking-widest uppercase text-cream/50 mb-2">
                Password
              </label>
              <div className="relative">
                <FiLock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/30" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm(p => ({ ...p, password: e.target.value }))}
                  placeholder="Your password"
                  className="input-field pl-9 pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/30 hover:text-gold transition-colors"
                >
                  {showPassword ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                  Signing In…
                </>
              ) : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-8 p-4 bg-dark-800 border border-dark-700">
            <p className="font-body font-light text-xs text-cream/30 mb-2 uppercase tracking-widest">Demo Credentials</p>
            <p className="font-body font-light text-xs text-cream/50">admin@restaurant.com</p>
            <p className="font-body font-light text-xs text-cream/50">admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
