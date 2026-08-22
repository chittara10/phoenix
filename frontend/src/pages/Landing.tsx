import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Compass, TrendingUp, Layers, CheckCircle2, BookOpen, Clock, Users } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative pt-6 sm:pt-12 text-center space-y-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-brand-500/20 to-cyan-500/20 border border-brand-500/30 text-xs font-bold text-brand-300">
          <Sparkles className="h-3.5 w-3.5 text-brand-400" />
          <span>India's First Multi-Exam Preparation Leverage Engine</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1]">
          Your preparation can open{' '}
          <span className="bg-gradient-to-r from-brand-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            more than one exam.
          </span>
        </h1>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Preparing for <strong className="text-white">SSC CGL</strong>? You may already have <strong className="text-brand-400">78% overlap</strong> with RRB NTPC, <strong className="text-cyan-300">65% readiness</strong> for IBPS PO, and multiple other opportunities without starting from scratch.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/register"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 via-brand-500 to-cyan-500 hover:brightness-110 text-white font-bold text-sm shadow-xl shadow-brand-600/30 flex items-center justify-center gap-2 transition"
          >
            <span>Start Free Analysis</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/exams"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-sm transition"
          >
            Explore 20 Supported Exams
          </Link>
        </div>

        {/* Live Transferability Demo Banner */}
        <div className="pt-8">
          <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800/80 max-w-3xl mx-auto text-left shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Live Transfer Example</span>
              </div>
              <span className="text-xs text-brand-400 font-semibold">1 Study Track → 5 Parallel Exams</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-[11px] text-slate-400 font-medium">Your Primary Target</div>
                <div className="text-sm font-bold text-white mt-0.5">SSC CGL</div>
                <div className="text-xs text-brand-400 font-semibold mt-1">Core: Quant, Reasoning, English, GA</div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30">
                <div className="text-[11px] text-emerald-300 font-medium">Auto-Recommended #1</div>
                <div className="text-sm font-bold text-white mt-0.5">RRB NTPC</div>
                <div className="text-xs text-emerald-400 font-semibold mt-1">✓ 84% Overlap (+18h Railway GK)</div>
              </div>

              <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/30">
                <div className="text-[11px] text-cyan-300 font-medium">Auto-Recommended #2</div>
                <div className="text-sm font-bold text-white mt-0.5">IBPS Clerk / PO</div>
                <div className="text-xs text-cyan-400 font-semibold mt-1">✓ 68% Overlap (+14h Banking GK)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Value Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center">
            <Compass className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-lg text-white">Transparent Syllabus Overlap</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Never wonder what is common and what is missing. We dissect subjects into canonical topics and pinpoint exact differences down to estimated study hours.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-lg text-white">High-Leverage Topic ROI</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Discover the highest-leverage topics that unlock up to 9 competitive exams with a single preparation cycle, maximizing your return on study time.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-card space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="font-bold text-lg text-white">Explainable AI Insights</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Click &ldquo;Why this exam?&rdquo; to receive structured, factual AI explanations grounded in verified eligibility rules and missing-topic roadmaps.
          </p>
        </div>
      </section>

      {/* 20 Supported Exams Preview */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Initial Support for 20 Top National Exams</h2>
          <p className="text-xs sm:text-sm text-slate-400">Classified across 9 distinct recruitment categories in India</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {[
            { name: 'UPSC CSE', cat: 'Civil Services' },
            { name: 'UPSC CDS', cat: 'Defence' },
            { name: 'UPSC CAPF', cat: 'Defence' },
            { name: 'SSC CGL', cat: 'SSC' },
            { name: 'SSC CHSL', cat: 'SSC' },
            { name: 'SSC MTS', cat: 'SSC' },
            { name: 'SSC CPO', cat: 'SSC' },
            { name: 'RRB NTPC', cat: 'Railways' },
            { name: 'RRB Group D', cat: 'Railways' },
            { name: 'IBPS PO', cat: 'Banking' },
            { name: 'IBPS Clerk', cat: 'Banking' },
            { name: 'SBI PO', cat: 'Banking' },
            { name: 'SBI Clerk', cat: 'Banking' },
            { name: 'RBI Grade B', cat: 'Regulatory' },
            { name: 'NABARD Grade A', cat: 'Regulatory' },
            { name: 'SEBI Grade A', cat: 'Regulatory' },
            { name: 'CTET', cat: 'Teaching' },
            { name: 'UGC NET', cat: 'Teaching' },
            { name: 'GATE', cat: 'Engineering' },
            { name: 'CAT', cat: 'Management' }
          ].map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-brand-500/30 transition">
              <div className="text-xs font-bold text-white">{item.name}</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{item.cat}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-brand-900/60 via-slate-900 to-cyan-950/60 border border-brand-500/30 text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Ready to discover your hidden exam matches?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Create your academic profile, mark topics you already know, and unlock personalized multi-exam recommendations in under 2 minutes.
        </p>
        <div>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition"
          >
            <span>Get Started Now</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
