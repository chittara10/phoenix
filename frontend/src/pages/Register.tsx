import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, Lock, Mail, User, BookOpen, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const Register: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentExamId, setCurrentExamId] = useState('ssc-cgl');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await api.register({
        email,
        password,
        full_name: fullName,
        current_exam_id: currentExamId
      });
      login(res.token, res);
      navigate('/profile');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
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
        <h1 className="text-2xl font-extrabold text-white">Create Your Aspirant Account</h1>
        <p className="text-xs text-slate-400">Map your preparation across 20 Indian competitive exams</p>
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
            <label className="text-xs font-semibold text-slate-300">Full Name</label>
            <div className="relative">
              <User className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
                placeholder="e.g. Rahul Sharma"
              />
            </div>
          </div>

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
                placeholder="rahul@example.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300">Current Primary Exam</label>
            <div className="relative">
              <BookOpen className="h-4 w-4 text-slate-500 absolute left-3 top-3" />
              <select
                value={currentExamId}
                onChange={(e) => setCurrentExamId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              >
                <option value="ssc-cgl">SSC CGL (Combined Graduate Level)</option>
                <option value="ssc-chsl">SSC CHSL (10+2 Level)</option>
                <option value="rrb-ntpc">RRB NTPC (Railways)</option>
                <option value="ibps-po">IBPS PO (Banking)</option>
                <option value="ibps-clerk">IBPS Clerk (Banking)</option>
                <option value="sbi-po">SBI PO (Banking)</option>
                <option value="upsc-cse">UPSC CSE (Civil Services)</option>
                <option value="upsc-cds">UPSC CDS (Defence)</option>
                <option value="cat">CAT (Management)</option>
                <option value="gate">GATE (General Aptitude)</option>
              </select>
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
                placeholder="Minimum 6 characters"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-400 font-bold text-sm text-white shadow-lg shadow-brand-500/25 transition disabled:opacity-50"
          >
            {isLoading ? 'Creating account...' : 'Create Account & Setup Profile'}
          </button>
        </form>

        <p className="text-xs text-slate-400 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 hover:underline font-semibold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
