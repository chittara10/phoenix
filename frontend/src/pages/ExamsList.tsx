import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Search, ArrowRight, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';
import { Exam } from '../types';

export const ExamsList: React.FC = () => {
  const [exams, setExams] = useState<Exam[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadExams = async () => {
      setIsLoading(true);
      try {
        const [list, cats] = await Promise.all([
          api.getExams(selectedCategory, undefined, search),
          api.getCategories()
        ]);
        setExams(list || []);
        setCategories(cats || []);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    loadExams();
  }, [selectedCategory, search]);

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
          <Layers className="h-4 w-4" />
          <span>Comprehensive 20-Exam Directory</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Explore Indian Competitive Exams
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Browse exam structures, qualification criteria, syllabus subjects, and conducting agencies.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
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

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search exam name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-brand-500 transition"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-slate-400 text-sm">Loading exam catalog...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {exams.map(exam => (
            <div key={exam.id} className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/30 transition shadow-xl space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    {exam.category}
                  </span>
                  <h3 className="font-extrabold text-base text-white mt-1">{exam.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{exam.conducting_organization}</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 space-y-1">
                <div>Education Level: <strong className="text-white">{exam.education_level}</strong></div>
                <div>Subjects: <strong className="text-brand-400">{exam.subjects_list?.join(', ')}</strong></div>
                <div>Total Topics: <strong className="text-white">{exam.total_topics} topics</strong> (~{exam.estimated_prep_hours}h)</div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <Link
                  to={`/comparison/${exam.id}`}
                  className="text-xs font-semibold text-brand-400 hover:underline flex items-center gap-1"
                >
                  <span>Compare with my prep</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={`/exams/${exam.id}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
