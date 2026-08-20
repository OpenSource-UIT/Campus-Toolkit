'use client';

import React, { useState } from 'react';
import { TOOLS_CONFIG } from '@/config/tools';
import AttendanceCalculator from '@/components/tools/AttendanceCalculator';
import GpaCalculator from '@/components/tools/GpaCalculator';
import JsonCsvConverter from '@/components/tools/JsonCsvConverter';
import PomodoroTimer from '@/components/tools/PomodoroTimer';

import {
  GraduationCap,
  Calculator,
  FileCode,
  Timer,
  Search,
  LayoutGrid,
  Zap,
  ChevronRight,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

const ICON_MAP = {
  Calculator: Calculator,
  GraduationCap: GraduationCap,
  FileCode: FileCode,
  Timer: Timer,
};

const COMPONENT_MAP: Record<string, React.ComponentType> = {
  AttendanceCalculator: AttendanceCalculator,
  GpaCalculator: GpaCalculator,
  JsonCsvConverter: JsonCsvConverter,
  PomodoroTimer: PomodoroTimer,
};

export default function Home() {
  const [activeToolId, setActiveToolId] = useState<string>('attendance-calculator');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'tabs' | 'grid'>('tabs');

  const filteredTools = TOOLS_CONFIG.filter((tool) => {
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeTool = TOOLS_CONFIG.find((t) => t.id === activeToolId) || TOOLS_CONFIG[0];
  const ActiveComponent = COMPONENT_MAP[activeTool.componentKey];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 w-full">
      {/* Top Navbar - 100% Edge-to-Edge */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm w-full">
        <div className="w-full px-6 lg:px-12 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30 text-white">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-black text-xl text-slate-900 tracking-tight flex items-center gap-2.5">
                Campus Toolkit
                {/* <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
                  Static Edition
                </span> */}
              </h1>
              <p className="text-xs text-slate-500 font-semibold hidden sm:block">
                In-Browser Student Productivity & Academic Utilities
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <button
                onClick={() => setViewMode('tabs')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  viewMode === 'tabs'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4" /> Workspace
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-4 h-4" /> All Tools ({TOOLS_CONFIG.length})
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container - 100% Full Width Expansion */}
      <main className="w-full px-6 lg:px-12 py-8 flex-1 space-y-8">
        {/* Full Width Hero Banner */}
        <div className="relative rounded-3xl p-8 sm:p-10 overflow-hidden bg-white border border-slate-200 shadow-lg shadow-slate-200/50 w-full">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-indigo-50/80 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="space-y-3 max-w-4xl">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Empower Your Campus Workflow with Zero Server Latency.
              </h2>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">
                Zero backend server calls, zero database tracking. All attendance formulas, GPA calculations, JSON/CSV parsing, and Pomodoro timers run purely inside your browser.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 w-full lg:w-auto shrink-0">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-center shadow-sm">
                <span className="block text-2xl font-black text-indigo-600 font-mono-code">4</span>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Core Tools</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-center shadow-sm">
                <span className="block text-2xl font-black text-emerald-600 font-mono-code">0 ms</span>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Server Latency</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-center shadow-sm">
                <span className="block text-2xl font-black text-cyan-600 font-mono-code">100%</span>
                <span className="text-[11px] text-slate-500 uppercase tracking-wider font-bold">Offline Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar - Full Width */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm w-full">
          <div className="flex items-center gap-3 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {['All', 'Academics', 'Productivity', 'Developer'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools by name..."
              className="w-full glass-input pl-11 pr-4 py-2.5 rounded-xl text-xs font-semibold text-slate-900 placeholder-slate-400"
            />
          </div>
        </div>

        {/* View Mode: Grid View */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {filteredTools.map((tool) => {
              const IconComp = ICON_MAP[tool.icon];
              return (
                <div
                  key={tool.id}
                  onClick={() => {
                    setActiveToolId(tool.id);
                    setViewMode('tabs');
                  }}
                  className="glass-panel-interactive p-6 rounded-3xl cursor-pointer flex flex-col justify-between group min-h-[240px] bg-white border border-slate-200"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                        <IconComp className="w-6 h-6" />
                      </div>
                      {tool.badge && (
                        <span className="text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-3 py-1 rounded-lg border border-slate-200">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-base text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                    <span>Open Tool</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View Mode: Tabbed Workspace */}
        {viewMode === 'tabs' && (
          <div className="space-y-6 w-full">
            {/* Tool Tabs Ribbon */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
              {TOOLS_CONFIG.map((tool) => {
                const IconComp = ICON_MAP[tool.icon];
                const isActive = tool.id === activeToolId;
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveToolId(tool.id)}
                    className={`p-5 rounded-2xl text-left border transition-all flex items-center gap-4 ${
                      isActive
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-600/20'
                        : 'bg-white text-slate-800 hover:bg-slate-50 border-slate-200 shadow-sm'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-xl shrink-0 ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-indigo-50 text-indigo-600'
                      }`}
                    >
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className={`text-sm font-extrabold truncate ${isActive ? 'text-white' : 'text-slate-900'}`}>
                        {tool.name}
                      </h4>
                      <span className={`text-xs font-medium block truncate mt-0.5 ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                        {tool.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Tool Stage - Full Width White Box */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 w-full">
              {ActiveComponent ? (
                <ActiveComponent />
              ) : (
                <div className="text-center py-16">
                  <p className="text-slate-500 text-sm">Tool component not found.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer - Full Width */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 w-full">
        <div className="w-full px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span>Campus Utility Toolkit • Full-Width Clean White Edition</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Next.js App Router Static Export</span>
            <span className="flex items-center gap-1 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" /> 100% Client-Side Pure
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
