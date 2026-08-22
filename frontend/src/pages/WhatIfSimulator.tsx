import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, Sparkles, CheckCircle2, TrendingUp, ArrowRight, Zap } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { HighLeverageTopic } from '../types';

export const WhatIfSimulator: React.FC = () => {
  const { profile } = useAuth();
  const [highLeverageTopics, setHighLeverageTopics] = useState<HighLeverageTopic[]>([]);
  const [selectedTopicIds, setSelectedTopicIds] = useState<string[]>(['ga_banking_awareness', 'quant_data_interpretation']);
  const [simResults, setSimResults] = useState<any>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    const loadTopics = async () => {
      try {
        const res = await api.getHighLeverageTopics();
        setHighLeverageTopics(res.high_leverage_topics || []);
      } catch (e) {
        console.error(e);
      }
    };
    loadTopics();
  }, []);

  const runSimulation = async () => {
    setIsSimulating(true);
    try {
      const res = await api.simulateWhatIf(selectedTopicIds, 20);
      setSimResults(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSimulating(false);
    }
  };

  useEffect(() => {
    runSimulation();
  }, [selectedTopicIds, profile]);

  const toggleTopic = (id: string) => {
    setSelectedTopicIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Preparation Simulation Sandbox</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          &ldquo;What if I study these missing topics?&rdquo;
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
          Select one or more topics you are planning to study next. ExamBridge simulates your preparation trajectory and projects newly unlocked exams in real time.
        </p>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center justify-between">
          <span>Select Potential Topics to Study</span>
          <span className="text-brand-400">{selectedTopicIds.length} topics selected</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {highLeverageTopics.slice(0, 12).map(t => {
            const isSelected = selectedTopicIds.includes(t.canonical_id);
            return (
              <button
                key={t.canonical_id}
                onClick={() => toggleTopic(t.canonical_id)}
                className={`p-3 rounded-xl text-left text-xs font-semibold transition border ${
                  isSelected
                    ? 'bg-brand-600/20 text-white border-brand-500 shadow-md shadow-brand-500/10'
                    : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="line-clamp-1">{t.topic_name}</span>
                  {isSelected && <span className="text-brand-400">✓</span>}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">{t.subject}</div>
              </button>
            );
          })}
        </div>
      </div>

      {simResults && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <span>Projected Preparation Impact ({simResults.unlocked_or_boosted_exams.length} High Boosts)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {simResults.all_exam_impacts.slice(0, 6).map((imp: any) => (
              <div
                key={imp.exam_id}
                className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {imp.category}
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-1">{imp.short_name}</h3>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    +{imp.readiness_increase}% Readiness
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <div>
                    <div className="text-[10px] text-slate-400">Baseline Readiness</div>
                    <div className="font-bold text-slate-300 mt-0.5">{imp.baseline_readiness}%</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-brand-400 font-semibold">Simulated Readiness</div>
                    <div className="font-bold text-brand-400 mt-0.5">{imp.simulated_readiness}%</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                  <span>Match Score: {imp.baseline_score} → <strong className="text-white">{imp.simulated_score}</strong></span>
                  <Link to={`/comparison/${imp.exam_id}`} className="text-brand-400 hover:underline font-semibold flex items-center gap-1">
                    <span>Compare</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-slate-500 p-4 rounded-xl bg-slate-950 border border-slate-800 text-center">
            {simResults.estimate_disclaimer}
          </div>
        </div>
      )}
    </div>
  );
};
