'use client';

import React, { useState, useEffect } from 'react';
import { calculateAttendance } from '@/utils/calculators';
import { CheckCircle2, AlertTriangle, XCircle, RotateCcw, Target, BookOpen, Award } from 'lucide-react';

const STORAGE_KEY = 'campus_toolkit_attendance_prefs';

export default function AttendanceCalculator() {
  const [present, setPresent] = useState<number>(36);
  const [total, setTotal] = useState<number>(45);
  const [target, setTarget] = useState<number>(75);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.present === 'number') setPresent(parsed.present);
        if (typeof parsed.total === 'number') setTotal(parsed.total);
        if (typeof parsed.target === 'number') setTarget(parsed.target);
      }
    } catch (e) {
      console.error('Failed to load attendance preferences:', e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ present, total, target }));
    } catch (e) {
      console.error('Failed to save attendance preferences:', e);
    }
  }, [present, total, target, isLoaded]);

  const result = calculateAttendance(present, total, target);

  const handleReset = () => {
    setPresent(36);
    setTotal(45);
    setTarget(75);
  };

  const getStatusBadge = () => {
    if (result.status === 'safe') {
      return (
        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Safe Attendance Margin
        </div>
      );
    } else if (result.status === 'warning') {
      return (
        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
          <AlertTriangle className="w-4 h-4 text-amber-600" /> Action Required
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300">
          <XCircle className="w-4 h-4 text-rose-600" /> Severe Shortfall
        </div>
      );
    }
  };

  return (
    <div className="space-y-8 w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            Attendance Goal Calculator
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-semibold">
            Calculate if you meet your mandatory attendance quota or how many classes you can skip.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 px-4 py-2 rounded-xl transition-colors"
        >
          <RotateCcw className="w-4 h-4 text-slate-500" /> Reset Default Values
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
        {/* Form Controls - High Contrast White Inputs */}
        <div className="lg:col-span-7 space-y-6 bg-slate-50 p-8 rounded-3xl border border-slate-200">
          <div>
            <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">
              Present Classes Attended
            </label>
            <input
              type="number"
              min="0"
              value={present}
              onChange={(e) => setPresent(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full bg-white border border-slate-300 px-5 py-3.5 rounded-2xl font-black text-slate-900 text-lg shadow-sm focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
              placeholder="e.g. 36"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-2">
              Total Conducted Classes
            </label>
            <input
              type="number"
              min="0"
              value={total}
              onChange={(e) => setTotal(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full bg-white border border-slate-300 px-5 py-3.5 rounded-2xl font-black text-slate-900 text-lg shadow-sm focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
              placeholder="e.g. 45"
            />
            {total === 0 && (
              <p className="text-xs text-amber-700 font-bold mt-2 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Total classes set to 0.
              </p>
            )}
          </div>

          <div className="pt-2">
            <div className="flex justify-between items-center mb-3">
              <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-600" />
                Target Goal Percentage
              </label>
              <span className="text-base font-black text-indigo-700 bg-indigo-50 px-4 py-1 rounded-xl border border-indigo-200">
                {target}%
              </span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={target}
              onChange={(e) => setTarget(parseInt(e.target.value) || 75)}
              className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs font-bold text-slate-600 mt-2">
              <span>50%</span>
              <span>75% (Mandatory Standard)</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-between items-center text-center relative overflow-hidden">
          <div className="w-full flex justify-end mb-4">{getStatusBadge()}</div>

          <div className="w-full py-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Current Attendance Rate</span>
            <div className="text-6xl font-black text-slate-900 mt-4 font-mono-code tracking-tight">
              {result.formattedPercentage}
            </div>
            <p className="text-xs font-bold text-slate-600 mt-2">
              {present} attended out of {total} total classes
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full my-6 bg-slate-100 rounded-full h-4 p-0.5 border border-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                result.status === 'safe'
                  ? 'bg-emerald-500 shadow-sm'
                  : result.status === 'warning'
                  ? 'bg-amber-500 shadow-sm'
                  : 'bg-rose-500 shadow-sm'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, isNaN(result.currentPercentage) ? 0 : result.currentPercentage))}%` }}
            />
          </div>

          {/* Status Report */}
          <div
            className={`w-full p-5 rounded-2xl text-left border ${
              result.status === 'safe'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : result.status === 'warning'
                ? 'bg-amber-50 border-amber-200 text-amber-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3">
              <Award className="w-6 h-6 shrink-0 text-indigo-600 mt-0.5" />
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider mb-1">Status Report</h4>
                <p className="text-xs leading-relaxed font-bold">{result.message}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
