import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookCheck,
  Sparkles,
  TrendingUp,
  SlidersHorizontal,
  Layers,
  CalendarDays,
  User,
  Settings,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { profile } = useAuth();

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/preparation', label: 'Preparation Tracker', icon: BookCheck },
    { to: '/recommendations', label: 'Recommended Exams', icon: Sparkles, badge: 'AI Match' },
    { to: '/roi', label: 'High-Leverage Topics', icon: TrendingUp, badge: 'Unique' },
    { to: '/what-if', label: 'What-If Simulator', icon: SlidersHorizontal },
    { to: '/exams', label: 'All 20 Exams', icon: Layers },
    { to: '/calendar', label: 'Deadlines & Calendar', icon: CalendarDays },
    { to: '/profile', label: 'My Academic Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:block border-r border-slate-800/80 bg-slate-950/50 p-4 space-y-6">
      {/* Current Exam Mini Card */}
      {profile && (
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-slate-800/80 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-brand-400">Current Focus</div>
          <div className="font-bold text-sm text-white line-clamp-1">{profile.current_exam_name || profile.current_exam_id}</div>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <span>Age: <strong className="text-slate-200">{profile.age} yrs</strong></span>
            <span>Study: <strong className="text-slate-200">{profile.study_hours_per_day}h/d</strong></span>
          </div>
        </div>
      )}

      {/* Nav List */}
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-600/15 text-brand-400 border border-brand-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Tagline Footer */}
      <div className="pt-4 border-t border-slate-800/60 text-xs text-slate-500 text-center leading-relaxed">
        &ldquo;Your preparation can open more than one exam.&rdquo;
      </div>
    </aside>
  );
};
