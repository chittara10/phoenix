import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Clock, Layers, CheckCircle } from 'lucide-react';
import { Recommendation } from '../types';

interface ExamCardProps {
  rec: Recommendation;
  onExplainAI: (examId: string) => void;
}

export const ExamCard: React.FC<ExamCardProps> = ({ rec, onExplainAI }) => {
  const isEligible = rec.eligibility.eligible;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 hover:border-brand-500/40 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-brand-500/5 space-y-5">
      
      {/* Top Header & Tier Badge */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {rec.category}
            </span>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              rec.match_tier === 'Very High Match' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
              rec.match_tier === 'High Match' ? 'bg-brand-500/20 text-brand-300 border border-brand-500/30' :
              rec.match_tier === 'Moderate Match' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
              'bg-purple-500/20 text-purple-300 border border-purple-500/30'
            }`}>
              {rec.match_tier}
            </span>
          </div>
          <h3 className="font-extrabold text-lg text-white tracking-tight">{rec.name}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{rec.conducting_organization}</p>
        </div>

        <div className="text-right shrink-0">
          <div className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent">
            {rec.recommendation_score}
          </div>
          <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Match Score</div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-3 gap-2.5 py-3 px-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
        <div>
          <div className="text-[10px] text-slate-400 font-medium">Syllabus Overlap</div>
          <div className="text-base font-bold text-brand-400 mt-0.5">{rec.overlap_percentage}%</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-medium">Your Readiness</div>
          <div className="text-base font-bold text-emerald-400 mt-0.5">{rec.readiness_percentage}%</div>
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-medium">Gap to Bridge</div>
          <div className="text-base font-bold text-amber-400 mt-0.5">+{rec.estimated_additional_hours} hrs</div>
        </div>
      </div>

      {/* Eligibility status row */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/60">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className={`h-4 w-4 ${isEligible ? 'text-emerald-400' : 'text-rose-400'}`} />
          <span className={isEligible ? 'text-emerald-300 font-medium' : 'text-rose-300'}>
            {rec.eligibility.status}
          </span>
        </div>
        {rec.application_deadline && (
          <div className="text-slate-400">
            Deadline: <span className="text-slate-200 font-medium">{rec.application_deadline}</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-1">
        <button
          onClick={() => onExplainAI(rec.exam_id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-brand-600/20 to-cyan-600/20 hover:from-brand-600/30 hover:to-cyan-600/30 border border-brand-500/30 text-xs font-bold text-brand-300 transition"
        >
          <Sparkles className="h-3.5 w-3.5 text-brand-400" />
          <span>Why this exam?</span>
        </button>

        <Link
          to={`/comparison/${rec.exam_id}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition"
        >
          <span>Compare Syllabus</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};
