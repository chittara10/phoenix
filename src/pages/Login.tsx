import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, Lock, Mail, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('aspirant@exambridge.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await api.login({ email, password });
      login(res.token, res);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setEmail('aspirant@exambridge.ai');
    setPassword('password123');
    setIsLoading(true);
    try {
      // Try login or register default demo
      try {
        const res = await api.login({ email: 'aspirant@exambridge.ai', password: 'password123' });
        login(res.token, res);
        navigate('/dashboard');
      } catch {
        const res = await api.register({
          email: 'aspirant@exambridge.ai',
          password: 'password123',
          full_name: 'Rahul Sharma',
          current_exam_id: 'ssc-cgl'
        });
        login(res.token, res);
        navigate('/dashboard');
      }
    } catch (e: any) {
      setError('Quick demo initialization failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex h-12 w-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-cyan-400 p-0.5 shadow-lg shadow-brand-500/20 mb-2">
          <div className="h-full w-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <Compass className="h-6 w-6 text-brand-400" />
          </div>
        </div>
        <h1 className="text-2xl font-extrabold text-white">Welcome Back to ExamBridge</h1>
        <p className="text-xs text-slate-400">Sign in to resume your preparation mapping</p>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-5">
        {error && (
          <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Email Address</label>
            <div className="relative">
              <Mail className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
                placeholder="name@domain.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <div className="relative">
              <Lock className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-400 font-bold text-sm text-white shadow-lg shadow-brand-500/25 transition disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="relative text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
          <span className="relative px-3 bg-slate-900 text-[11px] text-slate-500 font-medium">OR QUICK DEMO</span>
        </div>

        <button
          onClick={handleQuickDemo}
          disabled={isLoading}
          className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-brand-400 transition flex items-center justify-center gap-2"
        >
          <span>One-Click Demo Login (SSC CGL Aspirant)</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>

        <p className="text-xs text-slate-400 text-center">
          Don't have an account?{' '}
          <Link to="/register" className="text-brand-400 hover:underline font-semibold">
            Create Profile
          </Link>
        </p>
      </div>
    </div>
  );
};
