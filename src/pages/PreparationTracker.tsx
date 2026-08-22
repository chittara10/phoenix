import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookCheck,
  Sparkles,
  Clock,
  Layers,
  CheckCircle2,
  Filter,
  Save,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PreparationProgress, Subject } from '../types';
import { ProgressRing } from '../components/ProgressRing';
import { TopicRow } from '../components/TopicRow';

export const PreparationTracker: React.FC = () => {
  const { profile } = useAuth();
  const [prep, setPrep] = useState<PreparationProgress | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<string>('');

  const fetchPrep = async () => {
    setIsLoading(true);
    try {
      const data = await api.getPreparation();
      setPrep(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPrep();
  }, [profile]);

  const handleStatusChange = async (topicId: string, newStatus: 'NOT_STARTED' | 'STUDIED' | 'CONFIDENT') => {
    if (!prep) return;
    
    setPrep(prev => {
      if (!prev) return prev;
      const updatedSubjects = prev.subjects.map(s => {
        const updatedTopics = s.topics.map(t => {
          if (t.id === topicId) {
            return { ...t, status: newStatus };
          }
          return t;
        });
        return { ...s, topics: updatedTopics };
      });
      return { ...prev, subjects: updatedSubjects };
    });

    try {
      await api.updateTopicsProgress(prep.exam_id, [{ topic_id: topicId, status: newStatus }]);
      setSaveStatus('Progress saved');
      setTimeout(() => setSaveStatus(''), 2000);
      const refreshed = await api.getPreparation(prep.exam_id);
      setPrep(refreshed);
    } catch (err) {
      console.error(err);
    }
  };

  const subjectsToDisplay = prep?.subjects.filter(s => selectedSubjectId === 'all' || s.id === selectedSubjectId) || [];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
            <BookCheck className="h-4 w-4" />
            <span>Interactive Topic Tracker</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {prep?.short_name || prep?.exam_name || 'Syllabus'} Preparation Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Mark your mastery level for each topic. Every checkmark immediately recalibrates your multi-exam recommendation readiness.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveStatus && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
              ✓ {saveStatus}
            </span>
          )}
          <Link
            to="/recommendations"
            className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-xs shadow-lg shadow-brand-500/25 flex items-center gap-1.5 transition"
          >
            <Sparkles className="h-4 w-4" />
            <span>Recalculate Matches</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <ProgressRing
            percentage={prep?.overall_progress_percentage || 0}
            size={80}
            strokeWidth={8}
            color="#0c87eb"
          />
          <div>
            <div className="text-xs text-slate-400 font-medium">Overall Progress</div>
            <div className="text-xl font-extrabold text-white">{prep?.overall_progress_percentage || 0}%</div>
            <div className="text-[10px] text-brand-400">{prep?.total_topics || 0} total syllabus topics</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
          <div className="text-[11px] text-emerald-400 font-bold uppercase tracking-wider">★ Confident Topics</div>
          <div className="text-2xl font-black text-white mt-1">{prep?.confident_topics || 0}</div>
          <div className="text-[10px] text-slate-400">Full 100% transferability score</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
          <div className="text-[11px] text-brand-400 font-bold uppercase tracking-wider">✓ Studied Topics</div>
          <div className="text-2xl font-black text-white mt-1">{prep?.studied_topics || 0}</div>
          <div className="text-[10px] text-slate-400">75% weightage readiness</div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
          <div className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">Est. Preparation Done</div>
          <div className="text-2xl font-black text-white mt-1">{prep?.completed_hours || 0}h</div>
          <div className="text-[10px] text-slate-400">of {prep?.total_estimated_hours || 0} total syllabus hours</div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedSubjectId('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
            selectedSubjectId === 'all'
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          All Subjects ({prep?.subjects.length || 0})
        </button>

        {prep?.subjects.map(s => (
          <button
            key={s.id}
            onClick={() => setSelectedSubjectId(s.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition shrink-0 flex items-center gap-2 ${
              selectedSubjectId === s.id
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <span>{s.name}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-950/60 font-bold">
              {s.progress_percentage}%
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {subjectsToDisplay.map(subj => (
          <div key={subj.id} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <h3 className="font-extrabold text-base text-white">{subj.name}</h3>
                <span className="text-xs text-slate-400">{subj.weightage || `${subj.topics.length} topics`}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-bold text-white">{subj.progress_percentage}% Complete</div>
                  <div className="text-[10px] text-slate-400">{subj.confident_count} confident · {subj.studied_count} studied</div>
                </div>
                <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-cyan-400 rounded-full transition-all duration-500"
                    style={{ width: `${subj.progress_percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              {subj.topics.map(t => (
                <TopicRow
                  key={t.id}
                  topic={t}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
