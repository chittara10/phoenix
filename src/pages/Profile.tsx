import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, MapPin, GraduationCap, BookOpen, Clock, CheckCircle2, AlertCircle, Save } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Exam } from '../types';

export const Profile: React.FC = () => {
  const { profile, refreshProfile } = useAuth();
  const navigate = useNavigate();

  const [exams, setExams] = useState<Exam[]>([]);
  const [formData, setFormData] = useState({
    full_name: 'Rahul Sharma',
    dob: '2002-05-15',
    state: 'Delhi',
    city: 'New Delhi',
    tenth_year: 2018,
    tenth_percent: 88.5,
    twelfth_year: 2020,
    twelfth_stream: 'Science (PCM)',
    twelfth_percent: 85.0,
    degree: 'Bachelor of Technology (B.Tech)',
    degree_stream: 'Computer Science',
    degree_year: 2024,
    degree_cgpa: 78.0,
    current_exam_id: 'ssc-cgl',
    prep_start_date: '2026-01-01',
    study_hours_per_day: 5.0
  });

  const [calculatedAge, setCalculatedAge] = useState(24);
  const [isSaving, setIsSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Calculate age automatically from DOB
  useEffect(() => {
    if (formData.dob) {
      const dobDate = new Date(formData.dob);
      const today = new Date();
      let age = today.getFullYear() - dobDate.getFullYear();
      const m = today.getMonth() - dobDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < dobDate.getDate())) {
        age--;
      }
      setCalculatedAge(isNaN(age) ? 22 : age);
    }
  }, [formData.dob]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const examsList = await api.getExams();
        setExams(examsList);
        if (profile) {
          setFormData({
            full_name: profile.full_name || 'Rahul Sharma',
            dob: profile.dob || '2002-05-15',
            state: profile.state || 'Delhi',
            city: profile.city || 'New Delhi',
            tenth_year: profile.tenth_year || 2018,
            tenth_percent: profile.tenth_percent || 88.5,
            twelfth_year: profile.twelfth_year || 2020,
            twelfth_stream: profile.twelfth_stream || 'Science (PCM)',
            twelfth_percent: profile.twelfth_percent || 85.0,
            degree: profile.degree || 'Bachelor of Technology (B.Tech)',
            degree_stream: profile.degree_stream || 'Computer Science',
            degree_year: profile.degree_year || 2024,
            degree_cgpa: profile.degree_cgpa || 78.0,
            current_exam_id: profile.current_exam_id || 'ssc-cgl',
            prep_start_date: profile.prep_start_date || '2026-01-01',
            study_hours_per_day: profile.study_hours_per_day || 5.0
          });
        }
      } catch (e) {
        console.error(e);
      }
    };
    loadData();
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? '' : parseFloat(value)) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMsg('');
    setSuccessMsg('');
    try {
      await api.saveProfile(formData);
      await refreshProfile();
      setSuccessMsg('Profile and eligibility parameters updated successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save profile');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-bold text-brand-400 uppercase tracking-wider">
          <GraduationCap className="h-4 w-4" />
          <span>Academic Profile & Eligibility Setup</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Aspirant Background & Preparation Baseline
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          ExamBridge uses your education, age, and study schedule to accurately calculate eligibility criteria and recommendation rankings.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Personal & Demographics */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800">
            <User className="h-4 w-4 text-brand-400" />
            <h2 className="font-bold text-base text-white">1. Personal & Location</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Full Name</label>
              <input
                type="text"
                name="full_name"
                required
                value={formData.full_name}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">Date of Birth</label>
                <span className="text-xs font-bold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-md border border-brand-500/20">
                  Calculated Age: {calculatedAge} years
                </span>
              </div>
              <input
                type="date"
                name="dob"
                required
                value={formData.dob}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">State of Domicile</label>
              <input
                type="text"
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                placeholder="e.g. Delhi, Maharashtra, UP"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">City / Location</label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g. New Delhi"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Educational Qualifications */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800">
            <GraduationCap className="h-4 w-4 text-cyan-400" />
            <h2 className="font-bold text-base text-white">2. Educational Qualifications</h2>
          </div>

          <div className="space-y-4">
            {/* 10th Standard */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">10th Standard (Secondary)</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Passing Year</label>
                  <input
                    type="number"
                    name="tenth_year"
                    value={formData.tenth_year}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Percentage / Grade (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    name="tenth_percent"
                    value={formData.tenth_percent}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            {/* 12th Standard / PUC */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">12th Standard / PUC (Higher Secondary)</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Stream</label>
                  <input
                    type="text"
                    name="twelfth_stream"
                    value={formData.twelfth_stream}
                    onChange={handleChange}
                    placeholder="Science / Commerce / Arts"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Passing Year</label>
                  <input
                    type="number"
                    name="twelfth_year"
                    value={formData.twelfth_year}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Percentage (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    name="twelfth_percent"
                    value={formData.twelfth_percent}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            {/* Graduation Degree */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Graduation / Degree</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Degree Name</label>
                  <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    placeholder="e.g. B.Tech, B.Sc, B.Com, B.A"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Specialization / Stream</label>
                  <input
                    type="text"
                    name="degree_stream"
                    value={formData.degree_stream}
                    onChange={handleChange}
                    placeholder="e.g. Computer Science, Mechanical, Economics"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">Graduation Year</label>
                  <input
                    type="number"
                    name="degree_year"
                    value={formData.degree_year}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400 font-medium">CGPA / Percentage (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    name="degree_cgpa"
                    value={formData.degree_cgpa}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Preparation Settings */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800">
            <BookOpen className="h-4 w-4 text-emerald-400" />
            <h2 className="font-bold text-base text-white">3. Current Preparation & Study Schedule</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-300">Primary Exam you are preparing for</label>
              <select
                name="current_exam_id"
                value={formData.current_exam_id}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              >
                {exams.map(e => (
                  <option key={e.id} value={e.id}>
                    {e.short_name} — {e.name} ({e.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Study Hours / Day</label>
              <input
                type="number"
                step="0.5"
                min="1"
                max="16"
                name="study_hours_per_day"
                value={formData.study_hours_per_day}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Submit button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="px-8 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center gap-2 transition disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            <span>{isSaving ? 'Saving Changes...' : 'Save Profile & Calculate Matches'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
