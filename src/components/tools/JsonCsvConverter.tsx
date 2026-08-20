'use client';

import React, { useState, useEffect } from 'react';
import { jsonToCsv, csvToJson } from '@/utils/converters';
import { FileCode, ArrowRightLeft, Copy, Check, AlertCircle } from 'lucide-react';

const SAMPLE_JSON = `[
  { "id": 101, "name": "Alice Smith", "department": "Computer Science", "gpa": 3.8 },
  { "id": 102, "name": "Bob Jones", "department": "Electrical Eng", "gpa": 3.5 },
  { "id": 103, "name": "Charlie Brown", "department": "Mechanical Eng", "gpa": 3.9 }
]`;

const SAMPLE_CSV = `id,name,department,gpa
101,Alice Smith,Computer Science,3.8
102,Bob Jones,Electrical Eng,3.5
103,Charlie Brown,Mechanical Eng,3.9
`;

export default function JsonCsvConverter() {
  const [mode, setMode] = useState<'json-to-csv' | 'csv-to-json'>('json-to-csv');
  const [inputText, setInputText] = useState<string>(SAMPLE_JSON);
  const [outputText, setOutputText] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Convert whenever input or mode changes
  useEffect(() => {
    setErrorMsg(null);
    if (!inputText.trim()) {
      setOutputText('');
      return;
    }

    try {
      if (mode === 'json-to-csv') {
        const csv = jsonToCsv(inputText);
        setOutputText(csv);
      } else {
        const json = csvToJson(inputText);
        setOutputText(json);
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error processing conversion.');
      setOutputText('');
    }
  }, [inputText, mode]);

  const handleToggleMode = () => {
    if (mode === 'json-to-csv') {
      setMode('csv-to-json');
      setInputText(SAMPLE_CSV);
    } else {
      setMode('json-to-csv');
      setInputText(SAMPLE_JSON);
    }
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };



  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <FileCode className="w-6 h-6 text-indigo-600" />
            JSON / CSV Text Converter
          </h2>
          <p className="text-sm text-slate-600 mt-1 font-medium">
            Purely client-side, zero-server data formatting for developers and researchers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleMode}
            className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-indigo-600/20 transition-all"
          >
            <ArrowRightLeft className="w-4 h-4" />
            {mode === 'json-to-csv' ? 'Switch to CSV → JSON' : 'Switch to JSON → CSV'}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-900 text-xs font-bold flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          <span><strong>Parsing Error:</strong> {errorMsg}</span>
        </div>
      )}

      {/* Dual Textareas - Spacious Tall Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Textarea */}
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
          <div className="flex justify-between items-center">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Input {mode === 'json-to-csv' ? 'JSON Array' : 'CSV Data'}
            </label>
            <span className="text-xs font-mono-code text-slate-500 font-bold">
              {inputText.length} chars
            </span>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full h-96 glass-input p-5 rounded-2xl font-mono-code text-xs leading-relaxed resize-none focus:ring-2 focus:ring-indigo-600"
            placeholder={
              mode === 'json-to-csv'
                ? 'Paste JSON array here...'
                : 'Paste CSV rows here...'
            }
          />
        </div>

        {/* Output Textarea */}
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm relative">
          <div className="flex justify-between items-center">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Converted Output ({mode === 'json-to-csv' ? 'CSV' : 'JSON'})
            </label>
            <button
              onClick={handleCopy}
              disabled={!outputText}
              className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl border transition-all ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Result'}
            </button>
          </div>
          <textarea
            readOnly
            value={outputText}
            className="w-full h-96 glass-input p-5 rounded-2xl font-mono-code text-xs leading-relaxed resize-none bg-white text-emerald-950 border-slate-200 font-semibold"
            placeholder="Converted output will appear here automatically..."
          />
        </div>
      </div>
    </div>
  );
}
