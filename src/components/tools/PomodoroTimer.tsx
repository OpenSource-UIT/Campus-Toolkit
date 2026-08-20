'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Volume2, VolumeX, CheckSquare, Plus, Trash2, BookOpen } from 'lucide-react';

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

const MODE_CONFIGS: Record<TimerMode, { label: string; defaultMinutes: number; color: string }> = {
  work: { label: 'Focus Work', defaultMinutes: 25, color: 'text-indigo-600' },
  shortBreak: { label: 'Short Break', defaultMinutes: 5, color: 'text-emerald-600' },
  longBreak: { label: 'Long Break', defaultMinutes: 15, color: 'text-cyan-600' },
};

interface StudyTask {
  id: string;
  text: string;
  completed: boolean;
}

export default function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>('work');
  const [minutes, setMinutes] = useState<number>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [tasks, setTasks] = useState<StudyTask[]>([
    { id: '1', text: 'Read Chapter 4 Architecture Docs', completed: false },
    { id: '2', text: 'Complete Math Assignment 3', completed: true },
  ]);
  const [newTaskText, setNewTaskText] = useState<string>('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Play synthetic chime using Web Audio API
  const playAudioChime = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch (e) {
      console.error('Web Audio chime error:', e);
    }
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsRunning(false);
            playAudioChime();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, soundEnabled]);

  const handleSwitchMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    const mins = MODE_CONFIGS[newMode].defaultMinutes;
    setMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(minutes * 60);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalDuration = minutes * 60;
  const progressPercent = ((totalDuration - secondsLeft) / totalDuration) * 100;

  const addTask = () => {
    if (!newTaskText.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), text: newTaskText.trim(), completed: false }]);
    setNewTaskText('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <Timer className="w-6 h-6 text-indigo-600" />
            Offline Pomodoro Study Timer
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-medium">
            Focus timer with in-browser Web Audio chime sound alerts and session task tracking.
          </p>
        </div>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all ${
            soundEnabled
              ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-sm'
              : 'bg-slate-100 text-slate-500 border-slate-300'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-indigo-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          {soundEnabled ? 'Chime Sound On' : 'Chime Muted'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Timer Main Box */}
        <div className="lg:col-span-7 bg-slate-50 p-8 rounded-3xl border border-slate-200 flex flex-col items-center justify-between text-center shadow-sm">
          {/* Mode Switcher Tabs */}
          <div className="flex bg-slate-200 p-1.5 rounded-2xl gap-1 w-full max-w-md shadow-inner">
            {(Object.keys(MODE_CONFIGS) as TimerMode[]).map((m) => (
              <button
                key={m}
                onClick={() => handleSwitchMode(m)}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  mode === m
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {MODE_CONFIGS[m].label}
              </button>
            ))}
          </div>

          {/* Large Countdown Display */}
          <div className="relative my-10 w-72 h-72 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="144"
                cy="144"
                r="124"
                stroke="currentColor"
                strokeWidth="14"
                className="text-slate-200"
                fill="transparent"
              />
              <circle
                cx="144"
                cy="144"
                r="124"
                stroke="currentColor"
                strokeWidth="14"
                strokeDasharray={2 * Math.PI * 124}
                strokeDashoffset={2 * Math.PI * 124 * (1 - progressPercent / 100)}
                strokeLinecap="round"
                className={`transition-all duration-1000 ${
                  mode === 'work'
                    ? 'text-indigo-600'
                    : mode === 'shortBreak'
                    ? 'text-emerald-500'
                    : 'text-cyan-500'
                }`}
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-6xl font-black tracking-tight text-slate-900 font-mono-code">
                {formatTime(secondsLeft)}
              </span>
              <span className={`text-xs font-extrabold mt-3 uppercase tracking-widest ${MODE_CONFIGS[mode].color}`}>
                {MODE_CONFIGS[mode].label}
              </span>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTimer}
              className={`flex items-center gap-2.5 px-10 py-3.5 rounded-2xl font-black text-sm shadow-xl transition-all ${
                isRunning
                  ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/25'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
              {isRunning ? 'Pause Timer' : 'Start Focus Session'}
            </button>

            <button
              onClick={handleReset}
              className="p-3.5 bg-white hover:bg-slate-100 text-slate-700 rounded-2xl border border-slate-300 shadow-sm transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Task List Column */}
        <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-2 mb-4">
              <CheckSquare className="w-5 h-5 text-indigo-600" /> Study Session Tasks
            </h3>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
                className="flex-1 glass-input px-4 py-2.5 rounded-xl text-xs font-semibold"
                placeholder="Add session goal or task..."
              />
              <button
                onClick={addTask}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-600/20"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    task.completed
                      ? 'bg-slate-50 border-slate-200 opacity-60 line-through text-slate-500'
                      : 'bg-white border-slate-200 text-slate-900 shadow-sm'
                  }`}
                >
                  <label className="flex items-center gap-3 text-xs font-bold cursor-pointer flex-1">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="w-4 h-4 rounded border-slate-300 bg-slate-100 text-indigo-600 focus:ring-0"
                    />
                    <span>{task.text}</span>
                  </label>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
            <span>Complete 4 work sessions to earn a 15-min long break!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
