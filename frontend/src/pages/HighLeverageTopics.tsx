import React, { useState, useEffect } from 'react';
import { TrendingUp, Sparkles, Layers, BookOpen, Clock, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import { HighLeverageTopic } from '../types';

export const HighLeverageTopics: React.FC = () => {
  const [topics, setTopics] = useState<HighLeverageTopic[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchROI = async () => {
      setIsLoading(true);
      try {
        const res = await api.getHighLeverageTopics();
        setTopics(res.high_leverage_topics || []);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchROI();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
          <TrendingUp className="h-4 w-4" />
          <span>Preparation Return on Investment (ROI)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          High-Leverage Multi-Exam Topics
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
          &ldquo;Study this topic once, benefit across multiple opportunities.&rdquo; These core topics appear across the highest number of recruitment exams in India.
        </p>
      </div>

      {/* Topics Grid */}
      {isLoading ? (
        <div className="py-20 text-center text-slate-400 text-sm">
          Calculating topic frequencies across 20 exam syllabi...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {topics.map((t, idx) => (
            <div
              key={t.canonical_id}
              className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 hover:border-emerald-500/30 transition shadow-xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Rank #{idx + 1}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{t.subject}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white mt-1">{t.topic_name}</h3>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-emerald-400">{t.roi_multiplier}x</div>
                  <div className="text-[9px] text-slate-400 uppercase font-semibold">Leverage Ratio</div>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed">
                {t.takeaway}
              </p>

              {/* Supported Exams Tags */}
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Applicable in {t.supported_exams_count} Exams ({t.coverage_percentage}% coverage):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {t.applicable_exams.map(e => (
                    <span key={e.id} className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-800/90 text-slate-200 border border-slate-700">
                      {e.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
