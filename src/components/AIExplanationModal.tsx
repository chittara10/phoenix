import React from 'react';
import { Sparkles, X, CheckCircle, ArrowRight, Clock, Target, Lightbulb, ShieldCheck } from 'lucide-react';
import { AIExplanationResult } from '../types';

interface AIExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading: boolean;
  data: AIExplanationResult | null;
}

export const AIExplanationModal: React.FC<AIExplanationModalProps> = ({
  isOpen,
  onClose,
  isLoading,
  data
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {isLoading ? (
          <div className="py-16 flex flex-col items-center justify-center space-y-4 text-center">
            <div className="h-12 w-12 rounded-full border-4 border-brand-500/20 border-t-brand-500 animate-spin"></div>
            <div className="font-bold text-lg text-white">Synthesizing Syllabus Evidence...</div>
            <p className="text-xs text-slate-400 max-w-md">
              Our AI engine is matching your completed topics, calculating transferability multipliers, and formulating your bridge roadmap.
            </p>
          </div>
        ) : data ? (
          <>
            {/* Header */}
            <div className="space-y-1.5 pr-8">
              <div className="flex items-center gap-2">
                <div className="px-2.5 py-0.5 rounded-md bg-brand-500/20 text-brand-400 border border-brand-500/30 text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Recommendation Rationale</span>
                </div>
                {data.ai_explanation.is_fallback && (
                  <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                    Deterministic Fallback Engine
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Why target <span className="text-brand-400">{data.target_exam_name}</span>?
              </h2>
            </div>

            {/* Verdict Chip */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-brand-950/60 to-slate-900 border border-brand-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">AI Strategic Verdict</span>
                <div className="text-base font-bold text-emerald-400 mt-0.5">{data.ai_explanation.verdict}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-extrabold text-white">{data.evidence_summary.overlap_percentage}%</div>
                <div className="text-[10px] text-slate-400">Syllabus Overlap</div>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Target className="h-3.5 w-3.5 text-brand-400" />
                <span>Executive Summary</span>
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                {data.ai_explanation.executive_summary}
              </p>
            </div>

            {/* Key Advantages */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>Key Transferability Advantages</span>
              </h3>
              <ul className="space-y-2">
                {data.ai_explanation.key_advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80">
                    <span className="mt-0.5 text-emerald-400 font-bold">✓</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actionable Bridge Plan */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                <span>Actionable Bridge Roadmap</span>
              </h3>
              <div className="text-xs sm:text-sm text-slate-300 bg-cyan-950/20 border border-cyan-500/20 p-4 rounded-xl leading-relaxed">
                {data.ai_explanation.actionable_bridge_plan}
              </div>
            </div>

            {/* ROI Analysis */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
                <span>Preparation ROI Multiplier</span>
              </h3>
              <div className="text-xs sm:text-sm text-slate-300 bg-amber-950/20 border border-amber-500/20 p-4 rounded-xl leading-relaxed">
                {data.ai_explanation.roi_analysis}
              </div>
            </div>

            {/* Footer Disclaimer */}
            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-500 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-slate-400 shrink-0" />
              <span>AI analysis grounded strictly in syllabus structures and eligibility datasets. Never hallucinating dates or official rules.</span>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};
