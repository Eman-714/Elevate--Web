import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal,
  Timer,
  Play,
  History,
  CheckCircle2,
  Copy,
  Search,
  FolderOpen,
  GitBranch,
  Puzzle,
  HelpCircle,
  Lightbulb,
  Wand2,
  RefreshCw,
  MoreVertical,
  ArrowUpRight,
  Bolt,
} from 'lucide-react';
import { SAMPLE_PROBLEM, INITIAL_SUGGESTIONS } from '../constants';
import { AISuggestion } from '../types';
import { GoogleGenAI } from '@google/genai';
import { UI } from '../uiTheme';

interface VibeCodeScreenProps {
  onNext: () => void;
}

export default function VibeCodeScreen({ onNext }: VibeCodeScreenProps) {
  const [code, setCode] = useState(`import pandas as pd
import numpy as np

def optimize_workflow(data_stream):
    """Process incoming stream for peak efficiency"""
    processed_data = []
    for entry in data_stream:
        val = np.log(entry.magnitude) * entry.weight
        processed_data.append(val)
    
    return np.mean(processed_data)`);

  const [suggestions, setSuggestions] = useState<AISuggestion[]>(INITIAL_SUGGESTIONS);
  const [aiThinking, setAiThinking] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const handleRunTests = () => {
    console.log('Running tests...');
  };

  const handleAskAI = async () => {
    if (!chatInput.trim()) return;

    setAiThinking(true);
    const userMessage = chatInput;
    setChatInput('');

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

      if (!apiKey) {
        const newSuggestion: AISuggestion = {
          id: Date.now().toString(),
          type: 'health',
          title: 'API Key Missing',
          description:
            'Add VITE_GEMINI_API_KEY in your .env file to enable live AI suggestions.',
        };
        setSuggestions((prev) => [newSuggestion, ...prev]);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `The user is working on a coding problem: "${SAMPLE_PROBLEM.title}".
The current code is:
\`\`\`python
${code}
\`\`\`

The user asks: "${userMessage}"

Provide a short, helpful suggestion or explanation.`,
      });

      const newSuggestion: AISuggestion = {
        id: Date.now().toString(),
        type: 'optimization',
        title: 'AI Insight',
        description: response.text || "I'm not sure how to help with that right now.",
      };

      setSuggestions((prev) => [newSuggestion, ...prev]);
    } catch (error) {
      console.error('AI Error:', error);

      const newSuggestion: AISuggestion = {
        id: Date.now().toString(),
        type: 'health',
        title: 'AI Error',
        description: 'Unable to fetch AI response right now. Please try again.',
      };

      setSuggestions((prev) => [newSuggestion, ...prev]);
    } finally {
      setAiThinking(false);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className={UI.header}>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className={UI.logoWrap}>
              <span className="text-white text-[28px] font-bold leading-none">E</span>
            </div>
            <h1 className={UI.brandText}>Elevate</h1>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <nav className="hidden md:flex items-center gap-6">
            <button className="text-slate-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-2">
              <FolderOpen className="w-4 h-4" /> Project
            </button>
            <button className="text-slate-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-2">
              <GitBranch className="w-4 h-4" /> Symbols
            </button>
            <button className="text-[#75a3ff] text-sm font-semibold flex items-center gap-2 border-b-2 border-[#4d8dff] pb-0.5">
              <Terminal className="w-4 h-4" /> Editor
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className={`${UI.panelSoft} hidden md:flex items-center gap-3 px-4 py-2 rounded-[16px]`}>
            <Timer className="text-[#75a3ff] w-5 h-5" />
            <div className="flex gap-1 font-mono text-lg font-medium">
              <span className="text-slate-100">42</span>
              <span className="text-slate-500">:</span>
              <span className="text-slate-100">18</span>
            </div>
          </div>

          <button className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            Quit
          </button>

          <button onClick={onNext} className={UI.buttonPrimary}>
            Next
          </button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <aside className={`w-16 flex flex-col items-center py-6 ${UI.sidebar}`}>
          <div className="flex flex-col gap-6">
            <button className="text-[#75a3ff]">
              <FolderOpen className="w-6 h-6" />
            </button>
            <button className="text-slate-500 hover:text-white transition-colors">
              <Search className="w-6 h-6" />
            </button>
            <button className="text-slate-500 hover:text-white transition-colors">
              <GitBranch className="w-6 h-6" />
            </button>
            <button className="text-slate-500 hover:text-white transition-colors">
              <Play className="w-6 h-6" />
            </button>
            <button className="text-slate-500 hover:text-white transition-colors">
              <Puzzle className="w-6 h-6" />
            </button>
          </div>

          <div className="mt-auto flex flex-col gap-6">
            <button className="text-slate-500 hover:text-white transition-colors">
              <HelpCircle className="w-6 h-6" />
            </button>
          </div>
        </aside>

        <section className="flex-1 flex flex-col bg-white/[0.015]">
          <div className="flex items-center gap-1 p-2 bg-white/[0.02] border-b border-white/10">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-md bg-[#2f6bff]/12 border border-[#2f6bff]/20 text-xs font-medium text-[#75a3ff]">
              <Terminal className="w-4 h-4" />
              solution.py
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-md hover:bg-white/[0.04] text-xs font-medium text-slate-400 cursor-pointer transition-colors">
              <History className="w-4 h-4" />
              History
            </div>
          </div>

          <div className="flex-1 font-mono text-[15px] overflow-y-auto leading-relaxed relative">
            <div className="absolute left-0 top-0 w-12 h-full border-r border-white/10 flex flex-col items-end pr-4 pt-6 text-slate-500 select-none z-0">
              {code.split('\n').map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="absolute inset-0 w-full h-full pl-16 pr-6 pt-6 pb-6 bg-transparent text-slate-200 resize-none outline-none z-10"
              spellCheck={false}
            />
          </div>

          <div className="h-48 border-t border-white/10 bg-white/[0.02] p-4 font-mono text-xs overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <span className="text-[#75a3ff] font-bold">TERMINAL</span>
                <span className="text-slate-500">OUTPUT</span>
                <span className="text-slate-500">DEBUG CONSOLE</span>
              </div>
              <span
                onClick={handleRunTests}
                className="text-[#75a3ff] cursor-pointer hover:underline"
              >
                Run All Tests
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-emerald-400">√ Build successful in 450ms</div>
              <div className="text-slate-300">$ npm run watch</div>
              <div className="text-slate-500">[10:42:01 AM] File change detected: solution.py</div>
              <div className="text-slate-500">[10:42:02 AM] Starting incremental compilation...</div>
              <div className="text-slate-100 font-bold">user@elevate-pro:~/project$ _</div>
            </div>
          </div>
        </section>

        <aside className={`w-[420px] flex flex-col ${UI.rightPanel}`}>
          <div className="flex-1 overflow-y-auto">
            <div className="p-8 border-b border-white/10">
              <div className="flex items-center gap-2 mb-6">
                <span className={UI.chipBlue}>Algorithm</span>
                <span className={UI.chipDark}>Medium</span>
              </div>

              <h1 className="text-2xl font-bold mb-4 text-white">{SAMPLE_PROBLEM.title}</h1>
              <p className="text-slate-300 leading-relaxed mb-6">{SAMPLE_PROBLEM.description}</p>

              <h3 className="text-lg font-semibold mb-3 text-white">Requirements</h3>
              <ul className="space-y-3 mb-8">
                {SAMPLE_PROBLEM.requirements.map((req, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="text-[#75a3ff] w-4 h-4 mt-0.5 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>

              <div className={`${UI.panel} rounded-xl p-4`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-200 uppercase">Input Format</span>
                  <Copy className="text-slate-400 w-4 h-4 cursor-pointer hover:text-white" />
                </div>
                <pre className="font-mono text-xs text-[#8db5ff]">{SAMPLE_PROBLEM.inputFormat}</pre>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  <h3 className="font-bold text-sm tracking-widest uppercase text-slate-400">
                    Your Helper AI
                  </h3>
                </div>
                <MoreVertical className="text-slate-500 w-4 h-4 cursor-pointer hover:text-white" />
              </div>

              <div className="relative mb-6">
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                  className={`w-full ${UI.input} px-4 py-3 text-sm`}
                  placeholder="Ask anything to Vibe..."
                  type="text"
                />
                <button
                  onClick={handleAskAI}
                  disabled={aiThinking}
                  className="absolute right-2 top-2 p-1.5 rounded-lg bg-[#2f6bff] text-white disabled:opacity-50"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {aiThinking && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-[#2f6bff]/10 border-l-2 border-[#4d8dff] p-3 rounded-r flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4 text-[#75a3ff] animate-spin" />
                      <span className="text-slate-200 text-sm animate-pulse">
                        Helper is thinking...
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {suggestions.map((s) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`${UI.panelSoft} p-4 rounded-xl border-l-4 transition-all hover:bg-white/[0.06] ${
                      s.type === 'optimization'
                        ? 'border-l-[#4d8dff]'
                        : s.type === 'health'
                          ? 'border-l-emerald-500'
                          : 'border-l-purple-500'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          s.type === 'optimization'
                            ? 'bg-[#2f6bff]/20 text-[#75a3ff]'
                            : s.type === 'health'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-purple-500/20 text-purple-400'
                        }`}
                      >
                        {s.type === 'optimization' ? (
                          <Lightbulb className="w-4 h-4" />
                        ) : s.type === 'health' ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Wand2 className="w-4 h-4" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h4 className="text-sm font-bold text-white">{s.title}</h4>
                          {s.isNew && (
                            <span className="text-[10px] bg-purple-500 px-1.5 py-0.5 rounded text-white font-bold">
                              NEW
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed mb-3">
                          {s.description}
                        </p>

                        {s.type === 'optimization' && (
                          <div className="flex gap-2">
                            <button className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded bg-[#2f6bff] text-white hover:brightness-110 transition-all">
                              Apply
                            </button>
                            <button className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded bg-white/[0.05] text-slate-300 hover:text-white transition-all">
                              Dismiss
                            </button>
                          </div>
                        )}

                        {s.type === 'new_component' && (
                          <button className="w-full py-2 rounded-lg bg-gradient-to-r from-[#2f6bff] to-purple-600 text-white font-bold text-xs hover:brightness-110 transition-all">
                            Review Code
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-white/10 bg-white/[0.02] flex items-center gap-4">
            <div className="relative">
              <div className="size-10 rounded-full overflow-hidden border border-[#4d8dff]/30 bg-white/[0.05] flex items-center justify-center">
                <Bolt className="w-4 h-4 text-[#75a3ff]" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-white">Vibe Assistant</p>
              <p className="text-[10px] text-slate-400">Always here to help you code faster.</p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}