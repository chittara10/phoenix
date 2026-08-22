import React, { useState, useEffect } from 'react';
import { Sparkles, Filter, Search, ShieldCheck, ArrowRight, Layers, HelpCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Recommendation, AIExplanationResult } from '../types';
import { ExamCard } from '../components/ExamCard';
import { AIExplanationModal } from '../components/AIExplanationModal';

export const Recommendations: React.FC = () => {
  const { profile } = useAuth();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // AI Modal state
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiData, setAiData] = useState<AIExplanationResult | null>(null);

  useEffect(() => {
    const loadRecs = async () => {
      setIsLoading(true);
      try {
        const [recsData, cats] = await Promise.all([
          api.getRecommendations(selectedCategory),
          api.getCategories()
        ]);
        setRecommendations(recsData.recommendations || []);
        setCategories(cats || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadRecs();
  }, [profile, selectedCategory]);

  const handleExplainAI = async (examId: string) => {
    setAiModalOpen(true);
    setAiLoading(true);
    try {
      const res = await api.explainRecommendation(examId);
      setAiData(res);
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoading(false);
    }
  };

  const filtered = recommendations.filter(r => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return r.name.toLowerCase().includes(q) || r.short_name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>Multi-Exam Discovery Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Recommended Exams for Your Preparation
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Ranked by transparent algorithm: Eligibility (Pass/Fail) + Syllabus Overlap % + Your Topic Readiness % - Missing Effort Gap.
          </p>
        </div>
      </div>

      {/* Filter Bar & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
                selectedCategory === cat
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search exam or body..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-brand-500 transition"
          />
        </div>
      </div>

      {/* Grid of Recommended Exams */}
      {isLoading ? (
        <div className="py-20 text-center text-slate-400 text-sm">
          Calculating syllabus overlap across 20 exams...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
          <Layers className="h-8 w-8 text-slate-600 mx-auto" />
          <div className="font-bold text-white">No exams match your search or filter</div>
          <p className="text-xs text-slate-400">Try selecting "All" categories or adjusting your search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(rec => (
            <ExamCard
              key={rec.exam_id}
              rec={rec}
              onExplainAI={handleExplainAI}
            />
          ))}
        </div>
      )}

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
