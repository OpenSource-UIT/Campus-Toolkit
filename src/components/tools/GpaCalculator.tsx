'use client';

import React, { useState, useEffect } from 'react';
import { Course, calculateGpa } from '@/utils/calculators';
import { Plus, Trash2, GraduationCap, RotateCcw, Award, BookOpenText } from 'lucide-react';

const STORAGE_KEY = 'campus_toolkit_gpa_courses';

const DEFAULT_COURSES: Course[] = [
  { id: '1', name: 'Data Structures & Algorithms', credits: 4, gradePoint: 10 },
  { id: '2', name: 'Database Management Systems', credits: 3, gradePoint: 9 },
  { id: '3', name: 'Computer Networks', credits: 3, gradePoint: 8 },
  { id: '4', name: 'Web Development Lab', credits: 2, gradePoint: 10 },
];

const GRADE_OPTIONS = [
  { label: 'O (10.0)', value: 10 },
  { label: 'A+ (9.0)', value: 9 },
  { label: 'A (8.0)', value: 8 },
  { label: 'B+ (7.0)', value: 7 },
  { label: 'B (6.0)', value: 6 },
  { label: 'C (5.0)', value: 5 },
  { label: 'F (0.0)', value: 0 },
];

export default function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>(DEFAULT_COURSES);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved state
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCourses(parsed);
        }
      }
    } catch (e) {
      console.error('Failed to load GPA courses:', e);
    }
    setIsLoaded(true);
  }, []);

  // Save state on change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    } catch (e) {
      console.error('Failed to save GPA courses:', e);
    }
  }, [courses, isLoaded]);

  const gpaResult = calculateGpa(courses);

  const addCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name: `Course ${courses.length + 1}`,
      credits: 3,
      gradePoint: 8,
    };
    setCourses([...courses, newCourse]);
  };

  const updateCourse = (id: string, field: keyof Course, value: any) => {
    setCourses(
      courses.map((c) => {
        if (c.id === id) {
          return { ...c, [field]: value };
        }
        return c;
      })
    );
  };

  const removeCourse = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const handleReset = () => {
    setCourses(DEFAULT_COURSES);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
            GPA / CGPA Calculator
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-medium">
            Calculate your weighted Grade Point Average dynamically with credit weightages.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 px-4 py-2 rounded-xl transition-colors"
        >
          <RotateCcw className="w-4 h-4 text-slate-500" /> Reset Default Courses
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table Column */}
        <div className="lg:col-span-8 space-y-5">
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-800">
                <thead className="bg-slate-100 text-xs uppercase font-extrabold text-slate-700 border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-6 py-4">Course Name</th>
                    <th scope="col" className="px-6 py-4 w-36">Credits</th>
                    <th scope="col" className="px-6 py-4 w-44">Grade Point</th>
                    <th scope="col" className="px-6 py-4 w-20 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {courses.map((course) => (
                    <tr key={course.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={course.name}
                          onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                          className="w-full glass-input px-4 py-2 rounded-xl text-sm font-semibold text-slate-900"
                          placeholder="e.g. Physics"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="number"
                          value={course.credits}
                          onChange={(e) => updateCourse(course.id, 'credits', parseFloat(e.target.value) || 0)}
                          className="w-full glass-input px-4 py-2 rounded-xl text-sm font-semibold text-slate-900"
                          placeholder="Credits"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={course.gradePoint}
                          onChange={(e) => updateCourse(course.id, 'gradePoint', parseFloat(e.target.value))}
                          className="w-full glass-input px-4 py-2 rounded-xl text-sm font-semibold bg-white text-slate-900"
                        >
                          {GRADE_OPTIONS.map((g) => (
                            <option key={g.value} value={g.value}>
                              {g.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => removeCourse(course.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                          title="Remove Course"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
              <button
                onClick={addCourse}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Course Row
              </button>
              <span className="text-xs font-bold text-slate-600">
                Total Listed Courses: {courses.length}
              </span>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4 bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col justify-between items-center text-center">
          <div className="w-full pt-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center justify-center gap-1.5">
              <Award className="w-5 h-5 text-indigo-600" /> Cumulative GPA
            </span>
            <div className="text-6xl font-black text-indigo-600 mt-6 font-mono-code tracking-tight">
              {gpaResult.gpa.toFixed(2)}
            </div>
            <p className="text-xs font-bold text-slate-500 mt-2">
              Out of 10.0 Scale
            </p>
          </div>

          <div className="w-full my-6 space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-600 flex items-center gap-2">
                <BookOpenText className="w-4 h-4 text-indigo-600" /> Total Credits:
              </span>
              <span className="font-extrabold text-slate-900 font-mono-code text-sm">{gpaResult.totalCredits}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-600">Quality Points Sum:</span>
              <span className="font-extrabold text-slate-900 font-mono-code text-sm">{gpaResult.totalPoints}</span>
            </div>
          </div>

          <div className="w-full p-4 bg-indigo-50 border border-indigo-200 rounded-2xl text-xs font-semibold text-indigo-900">
            <p>Weighted average recalculates instantly on every row modification.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
