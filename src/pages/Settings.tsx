import React, { useState } from 'react';
import { Settings as SettingsIcon, ShieldCheck, Key, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Settings: React.FC = () => {
  const { profile, logout } = useAuth();
  const [apiKeyStatus, setApiKeyStatus] = useState<string>('Connected (Gemini / Smart Deterministic Fallback Active)');

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
          <SettingsIcon className="h-4 w-4" />
          <span>System & Preferences</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Application Settings
        </h1>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
        <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800">
          <Key className="h-4 w-4 text-brand-400" />
          <h2 className="font-bold text-base text-white">AI Intelligence Engine Status</h2>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">LLM Mode</span>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Active
            </span>
          </div>
          <p className="text-xs text-slate-400">
            ExamBridge AI is configured to use Google Gemini 1.5 Flash when an API key is available in the environment, with automatic fallback to our deterministic multi-factor explanation engine.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <h2 className="font-bold text-base text-white">Session Management</h2>
        <p className="text-xs text-slate-400">
          Logged in as <strong className="text-white">{profile?.full_name || 'Guest Aspirant'}</strong>.
        </p>
        <button
          onClick={logout}
          className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-bold transition"
        >
          Sign Out & Reset Session
        </button>
      </div>
    </div>
  );
};
