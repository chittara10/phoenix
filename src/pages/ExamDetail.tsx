import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, ShieldCheck, ExternalLink, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { Exam } from '../types';

export const ExamDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [exam, setExam] = useState<Exam | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchDetail = async () => {
      setIsLoading(true);
      try {
        const data = await api.getExamDetail(id);
        setExam(data);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (isLoading) return <div className="py-20 text-center text-slate-400 text-sm">Loading exam details...</div>;
  if (!exam) return <div className="py-20 text-center text-slate-400">Exam not found.</div>;

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <Link to="/exams" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition">
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Exams</span>
      </Link>

      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-brand-300">
            {exam.category}
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
            exam.data_status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
          }`}>
            {exam.data_status} DATA
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">{exam.name} ({exam.short_name})</h1>
        <p className="text-xs sm:text-sm text-slate-400">{exam.conducting_organization}</p>

        <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-4 text-xs text-slate-300">
          <div>Required Education: <strong className="text-white">{exam.education_level}</strong></div>
          <div>Age Requirements: <strong className="text-white">{exam.age_requirements}</strong></div>
          {exam.application_deadline && <div>Application Deadline: <strong className="text-brand-400">{exam.application_deadline}</strong></div>}
        </div>
      </div>

      {/* Subjects & Topics */}
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-brand-400" />
          <span>Syllabus Breakdown</span>
        </h2>

        {exam.subjects?.map(s => (
          <div key={s.id} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="font-bold text-base text-white">{s.name}</h3>
              <span className="text-xs text-brand-400 font-semibold">{s.topics.length} topics</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {s.topics.map(t => (
                <div key={t.id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1">
                  <div className="font-semibold text-xs text-slate-200">{t.name}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>~{t.estimated_hours} hours</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
