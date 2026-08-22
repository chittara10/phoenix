import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  Calendar,
  Layers,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PreparationProgress, Recommendation, HighLeverageTopic, AIExplanationResult } from '../types';
import { ProgressRing } from '../components/ProgressRing';
import { ExamCard } from '../components/ExamCard';
import { AIExplanationModal } from '../components/AIExplanationModal';

export const Dashboard: React.FC = () => {
  const { profile } = useAuth();
  const [prep, setPrep] = useState<PreparationProgress | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [highLeverageTopics, setHighLeverageTopics] = useState<HighLeverageTopic[]>([]);
  const [deadlines, setDeadlines] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // AI Modal
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiData, setAiData] = useState<AIExplanationResult | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        const [prepData, recsData, roiData, deadData] = await Promise.all([
          api.getPreparation(),
          api.getRecommendations(),
          api.getHighLeverageTopics(),
          api.getDeadlines()
        ]);
        setPrep(prepData);
        setRecommendations(recsData.recommendations || []);
        setHighLeverageTopics((roiData.high_leverage_topics || []).slice(0, 4));
        setDeadlines((deadData.items || []).slice(0, 4));
      } catch (err) {
        console.error('Failed to load dashboard', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, [profile]);

  const handleExplainAI = async (examId: string) => {
    setAiModalOpen(true);
    setAiLoading(true);
    try {
      const res = await api.explainRecommendation(examId);
      setAiData(res);
    } catch (e) {
      console.error('AI explanation failed', e);
    } finally {
      setAiLoading(false);
    }
  };

  const top3Recs = recommendations.slice(0, 3);

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-brand-950/40 border border-slate-800 shadow-xl">
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-400 flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5" />
            <span>Preparation Transfer Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Hi, {profile ? profile.full_name.split(' ')[0] : 'Aspirant'} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            You are actively tracking <strong className="text-white">{prep?.short_name || 'SSC CGL'}</strong>. Based on your completed syllabus topics, ExamBridge has identified <strong className="text-brand-400">{recommendations.length} high-match parallel opportunities</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/preparation"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition flex items-center gap-1.5"
          >
            <BookOpen className="h-4 w-4 text-brand-400" />
            <span>Update Topics</span>
          </Link>
          <Link
            to="/recommendations"
            className="px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-xs font-bold text-white shadow-lg shadow-brand-500/25 transition flex items-center gap-1.5"
          >
            <Sparkles className="h-4 w-4" />
            <span>All Matches</span>
          </Link>
        </div>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Active Exam Prep */}
        <div className="p-5 sm:p-6 rounded-2xl glass-card flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Current Exam Progress</span>
            <div className="text-xl font-bold text-white line-clamp-1">{prep?.short_name || 'SSC CGL'}</div>
            <div className="text-xs text-slate-400 pt-1">
              <strong className="text-emerald-400">{prep?.confident_topics || 0}</strong> confident ·{' '}
              <strong className="text-brand-400">{prep?.studied_topics || 0}</strong> studied
            </div>
          </div>
          <ProgressRing
            percentage={prep?.overall_progress_percentage || 0}
            size={90}
            strokeWidth={8}
            color="#0c87eb"
          />
        </div>

        {/* Card 2: Daily Velocity */}
        <div className="p-5 sm:p-6 rounded-2xl glass-card space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Daily Study Hours</span>
            <Clock className="h-4 w-4 text-brand-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{profile?.study_hours_per_day || 4}</span>
            <span className="text-xs text-slate-400">hours / day</span>
          </div>
          <div className="text-xs text-slate-400">
            Estimated <strong className="text-slate-200">{Math.round((profile?.study_hours_per_day || 4) * 30)}h</strong> monthly preparation bandwidth.
          </div>
        </div>

        {/* Card 3: Top Recommended Synergy */}
        <div className="p-5 sm:p-6 rounded-2xl glass-card space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Top Match Exam</span>
            <Sparkles className="h-4 w-4 text-emerald-400" />
          </div>
          {top3Recs[0] ? (
            <>
              <div className="flex items-baseline justify-between">
                <span className="text-lg font-extrabold text-white">{top3Recs[0].short_name}</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {top3Recs[0].recommendation_score} Match
                </span>
              </div>
              <div className="text-xs text-slate-400">
                <strong className="text-brand-400">{top3Recs[0].overlap_percentage}%</strong> syllabus overlap · +{top3Recs[0].estimated_additional_hours}h gap
              </div>
            </>
          ) : (
            <div className="text-xs text-slate-400">Analyzing recommendations...</div>
          )}
        </div>
      </div>

      {/* Recommended Exams Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-400" />
              <span>Recommended Exams for You</span>
            </h2>
            <p className="text-xs text-slate-400">Based on your completed topics, eligibility qualifications, and overlap score</p>
          </div>
          <Link
            to="/recommendations"
            className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            <span>View All ({recommendations.length})</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {top3Recs.map(rec => (
            <ExamCard
              key={rec.exam_id}
              rec={rec}
              onExplainAI={handleExplainAI}
            />
          ))}
        </div>
      </section>

      {/* Grid: High Leverage Topics + Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* High-Leverage Topics Card */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                <span>High-Leverage Topics</span>
              </h3>
              <p className="text-xs text-slate-400">&ldquo;Study this topic once, benefit across multiple exams.&rdquo;</p>
            </div>
            <Link to="/roi" className="text-xs text-brand-400 hover:underline font-semibold">
              Explore All
            </Link>
          </div>

          <div className="space-y-2.5">
            {highLeverageTopics.map(topic => (
              <div key={topic.canonical_id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-xs text-slate-200">{topic.topic_name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Covers <strong className="text-emerald-400">{topic.supported_exams_count} exams</strong> across {topic.distinct_categories.join(', ')}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-extrabold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                    {topic.roi_multiplier}x ROI
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Exam Deadlines */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-cyan-400" />
                <span>Upcoming Application Deadlines</span>
              </h3>
              <p className="text-xs text-slate-400">Track key dates across matching competitive exams</p>
            </div>
            <Link to="/calendar" className="text-xs text-brand-400 hover:underline font-semibold">
              Calendar View
            </Link>
          </div>

          <div className="space-y-2.5">
            {deadlines.map(item => (
              <div key={item.exam_id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-slate-200">{item.short_name}</span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                      item.data_status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.data_status}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{item.name}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-semibold text-slate-200">
                    {item.application_deadline || 'Notification Soon'}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Exam: {item.exam_date || 'TBD'}
                  </div>
                </div>
              </div>
            ))}
          </div>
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
