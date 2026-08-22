import React, { useState, useEffect } from 'react';
import { Calendar, ShieldCheck, ExternalLink, Filter } from 'lucide-react';
import { api } from '../services/api';

export const CalendarDeadlines: React.FC = () => {
  const [deadlines, setDeadlines] = useState<any[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDeadlines = async () => {
      setIsLoading(true);
      try {
        const res = await api.getDeadlines();
        setDeadlines(res.items || []);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDeadlines();
  }, []);

  const categories = ['All', ...new Set(deadlines.map(d => d.category))];
  const filtered = filterCategory === 'All' ? deadlines : deadlines.filter(d => d.category === filterCategory);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
          <Calendar className="h-4 w-4" />
          <span>Application & Exam Date Tracker</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Exam Dates & Application Timelines
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
          Track official application windows and exam schedules across all 20 supported competitive exams.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
              filterCategory === cat
                ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Timeline Table */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/80 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Exam</th>
                <th className="p-4">Conducting Body</th>
                <th className="p-4">Category</th>
                <th className="p-4">Application Deadline</th>
                <th className="p-4">Exam Date</th>
                <th className="p-4">Data Status</th>
                <th className="p-4">Official Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filtered.map(item => (
                <tr key={item.exam_id} className="hover:bg-slate-800/40 transition">
                  <td className="p-4 font-bold text-white">
                    <div>{item.short_name}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{item.name}</div>
                  </td>
                  <td className="p-4 text-slate-300">{item.conducting_organization}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                      {item.category}
                    </span>
                  </td>
                  <td className="p-4 font-semibold text-slate-200">
                    {item.application_deadline || 'Notification Pending'}
                  </td>
                  <td className="p-4 text-brand-400 font-medium">
                    {item.exam_date || 'TBD'}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      item.data_status === 'VERIFIED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.data_status}
                    </span>
                  </td>
                  <td className="p-4">
                    {item.official_source ? (
                      <a
                        href={item.official_source}
                        target="_blank"
                        rel="noreferrer"
                        className="text-brand-400 hover:text-brand-300 flex items-center gap-1 font-semibold"
                      >
                        <span>Visit</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
