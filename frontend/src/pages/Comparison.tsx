import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Clock,
  CircleDot,
  ShieldCheck,
  AlertCircle,
  TrendingUp,
  Layers,
  ArrowRight
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { ExamComparison, AIExplanationResult } from '../types';
import { AIExplanationModal } from '../components/AIExplanationModal';

export const Comparison: React.FC = () => {
  const { id: targetExamId } = useParams<{ id: string }>();
  const { profile } = useAuth();
  const [comparison, setComparison] = useState<ExamComparison | null>(null);
  const [eligibility, setEligibility] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // AI Modal state
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiData, setAiData] = useState<AIExplanationResult | null>(null);

  useEffect(() => {
    if (!targetExamId) return;
    const fetchComparisonData = async () => {
      setIsLoading(true);
      try {
        const [compData, eligData] = await Promise.all([
          api.getComparison(targetExamId),
          api.checkEligibility(targetExamId)
        ]);
        setComparison(compData);
        setEligibility(eligData);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchComparisonData();
  }, [targetExamId, profile]);

  const handleExplainAI = async () => {
    if (!targetExamId) return;
    setAiModalOpen(true);
    setAiLoading(true);
    try {
      const res = await api.explainRecommendation(targetExamId);
      setAiData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-20 text-center text-slate-400 text-sm">
        Computing syllabus overlap and gap metrics...
      </div>
    );
  }

  if (!comparison) {
    return (
      <div className="py-20 text-center space-y-4">
        <div className="text-white font-bold text-lg">Exam comparison data unavailable.</div>
        <Link to="/recommendations" className="text-brand-400 text-xs font-semibold hover:underline">
          Return to Recommended Exams
        </Link>
      </div>
    );
  }

  const dailyHours = profile?.study_hours_per_day || 4.0;
  const weeksToBridge = Math.ceil(comparison.estimated_additional_hours / (dailyHours * 6));

  return (
    <div className="space-y-8 pb-12">
      {/* Back Button & Top Action */}
      <div className="flex items-center justify-between">
        <Link
          to="/recommendations"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Recommendations</span>
        </Link>

        <button
          onClick={handleExplainAI}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 hover:brightness-110 text-xs font-bold text-white shadow-lg shadow-brand-500/20 transition"
        >
          <Sparkles className="h-4 w-4" />
          <span>Why was this recommended? (AI Rationale)</span>
        </button>
      </div>

      {/* Main Comparison Header Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-brand-950/40 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
              <span>Syllabus Cross-Mapping</span>
            </div>
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-xl font-bold text-slate-300">{comparison.current_exam_name}</span>
              <span className="text-brand-400 font-extrabold">→</span>
              <span className="text-2xl sm:text-3xl font-black text-white">{comparison.target_exam_name}</span>
            </div>
            <p className="text-xs text-slate-400">
              Conducted by {comparison.target_conducting_org} · Category: <strong className="text-slate-200">{comparison.target_category}</strong>
            </p>
          </div>

          {/* Overlap & Readiness Badges */}
          <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80">
            <div className="text-center pr-4 border-r border-slate-800">
              <div className="text-3xl font-black text-brand-400">{comparison.overlap_percentage}%</div>
              <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">Syllabus Overlap</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-emerald-400">{comparison.readiness_percentage}%</div>
              <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">Your Readiness</div>
            </div>
          </div>
        </div>

        {/* Common Subjects List */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Shared Subject Domains:</span>
          {comparison.common_subjects.map((sub, i) => (
            <span key={i} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-800 text-brand-300 border border-slate-700">
              ✓ {sub}
            </span>
          ))}
        </div>
      </div>

      {/* Structured Eligibility & Gap Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Eligibility Verification Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Eligibility Verification</span>
            </h3>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${
              eligibility?.eligible ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
            }`}>
              {eligibility?.status}
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-1.5">
            {eligibility?.reasons?.map((r: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                <span>{r}</span>
              </div>
            ))}
          </div>

          {eligibility?.special_conditions && (
            <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
              Note: {eligibility.special_conditions}
            </p>
          )}
        </div>

        {/* Effort & Gap Breakdown Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-400" />
              <span>Estimated Bridge Gap</span>
            </h3>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              +{comparison.estimated_additional_hours} Study Hours
            </span>
          </div>

          <div className="text-xs text-slate-300 leading-relaxed">
            At your planned study pace of <strong className="text-white">{dailyHours} hours/day</strong>, you can bridge all missing topics for {comparison.target_exam_name} in approximately <strong className="text-brand-400">~{weeksToBridge} weeks</strong> of focused preparation.
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>Already Covered: <strong className="text-emerald-400">{comparison.covered_hours}h</strong></span>
            <span>Additional Gap: <strong className="text-amber-400">{comparison.estimated_additional_hours}h</strong></span>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Covered vs Missing Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left: Already Covered Topics */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <h2 className="font-bold text-base text-white">
                Already Covered ({comparison.already_covered_topics.length})
              </h2>
            </div>
            <span className="text-xs text-emerald-400 font-semibold">{comparison.covered_hours} hours done</span>
          </div>

          {comparison.already_covered_topics.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No overlapping topics marked as completed yet.
            </div>
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {comparison.already_covered_topics.map(topic => (
                <div key={topic.canonical_id} className="p-3 rounded-xl bg-slate-950/70 border border-emerald-500/20 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-xs text-slate-200">{topic.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{topic.subject}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 shrink-0">
                    {topic.status === 'CONFIDENT' ? '★ Confident' : '✓ Studied'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Need to Cover (Missing / Gap Topics) */}
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <CircleDot className="h-5 w-5 text-amber-400" />
              <h2 className="font-bold text-base text-white">
                Need to Cover ({comparison.need_to_cover_topics.length})
              </h2>
            </div>
            <span className="text-xs text-amber-400 font-semibold">+{comparison.estimated_additional_hours} hours required</span>
          </div>

          {comparison.need_to_cover_topics.length === 0 ? (
            <div className="p-6 text-center text-xs text-emerald-400 font-semibold">
              🎉 100% of target topics are already in your syllabus!
            </div>
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {comparison.need_to_cover_topics.map(topic => (
                <div key={topic.canonical_id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-xs text-slate-200">{topic.name}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {topic.subject} · {topic.is_in_current_syllabus ? 'Present in current exam' : 'Target Exam Specific'}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 shrink-0">
                    +{topic.estimated_hours}h
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* AI Explanation Modal */}
      <AIExplanationModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        isLoading={aiLoading}
        data={aiData}
      />
    </div>
  );
};
