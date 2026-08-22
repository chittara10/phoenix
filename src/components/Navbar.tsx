import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Compass, User as UserIcon, BookOpen, LogOut, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo & Tagline */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 p-0.5 shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Compass className="h-5 w-5 text-brand-400" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                ExamBridge
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
                MVP Prototype
              </span>
            </div>
          </Link>
        </div>

        {/* Center / Current Exam Badge */}
        {profile && (
          <div className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <span className="text-slate-400">Targeting:</span>
            <span className="font-semibold text-brand-400">{profile.current_exam_name || profile.current_exam_id}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-slate-400">{profile.study_hours_per_day}h/day</span>
          </div>
        )}

        {/* Right action items */}
        <div className="flex items-center gap-3">
          <Link
            to="/recommendations"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md shadow-brand-600/25 hover:brightness-110 transition"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Find My Other Exams</span>
          </Link>

          {profile ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition text-xs"
              >
                <div className="w-6 h-6 rounded-full bg-brand-500/20 text-brand-400 font-bold flex items-center justify-center text-xs">
                  {profile.full_name.charAt(0)}
                </div>
                <span className="hidden sm:inline text-slate-200 font-medium">{profile.full_name.split(' ')[0]}</span>
              </Link>
              <button
                onClick={logout}
                title="Logout"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-xs font-semibold px-3 py-1.5 text-slate-300 hover:text-white transition">
                Sign In
              </Link>
              <Link to="/register" className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
