import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (admin) return <Navigate to="/admin/dashboard" replace />;

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back, Admin!');
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center relative overflow-hidden px-4">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=60"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.15) saturate(0.5)' }}
        />
        <div className="absolute inset-0 bg-dark-950/70" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-64 bg-gold-500/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="font-playfair text-4xl font-bold gold-text">Aura</span>
          <span className="font-playfair text-4xl font-light text-cream ml-1">Café</span>
          <p className="text-dark-50/50 text-sm mt-2 tracking-widest uppercase">Admin Portal</p>
        </div>

        <div className="glass gold-border rounded-2xl p-8 shadow-card">
          <h1 className="font-playfair text-2xl text-cream font-semibold mb-1">Welcome back</h1>
          <p className="text-dark-50/50 text-sm mb-8">Sign in to your admin dashboard</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-6"
            >
              <FiAlertCircle className="text-red-400 flex-shrink-0" size={15} />
              <p className="text-red-400 text-sm">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-dark-50/70 text-xs font-medium tracking-wider uppercase flex items-center gap-2">
                <FiMail size={12} className="text-gold-400" /> Email Address
              </label>
              <input
                name="email" type="email" autoComplete="email"
                placeholder="admin@auracafe.com"
                value={form.email} onChange={handleChange}
                className="w-full glass gold-border rounded-xl px-4 py-3 text-cream bg-transparent placeholder-dark-50/30 focus:outline-none focus:border-gold-400 transition-all duration-300 text-sm"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-dark-50/70 text-xs font-medium tracking-wider uppercase flex items-center gap-2">
                <FiLock size={12} className="text-gold-400" /> Password
              </label>
              <div className="relative">
                <input
                  name="password" type={showPass ? 'text' : 'password'} autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password} onChange={handleChange}
                  className="w-full glass gold-border rounded-xl px-4 py-3 pr-12 text-cream bg-transparent placeholder-dark-50/30 focus:outline-none focus:border-gold-400 transition-all duration-300 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-50/40 hover:text-gold-400 transition-colors"
                >
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gold w-full py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Signing in...
                </span>
              ) : 'Sign In to Dashboard'}
            </motion.button>
          </form>

          <p className="text-dark-50/30 text-xs text-center mt-6">
            Default: admin@auracafe.com / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
}
