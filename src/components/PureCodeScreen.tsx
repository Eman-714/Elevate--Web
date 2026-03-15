import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronRight,
  Clock3,
  Copy,
  FileCode2,
  History,
} from 'lucide-react';
import { SAMPLE_PROBLEM } from '../constants';
import { UI } from '../uiTheme';

interface PureCodeScreenProps {
  onNext: () => void;
}

const initialCode = `import pandas as pd
import numpy as np

def optimize_workflow(data_stream):
    """Process incoming stream for peak efficiency"""
    processed_data = []
    for entry in data_stream:
        val = np.log(entry.magnitude) * entry.weight
        processed_data.append(val)

    return np.mean(processed_data)`;

export default function PureCodeScreen({ onNext }: PureCodeScreenProps) {
  const [activeTab, setActiveTab] = useState<'solution' | 'history'>('solution');
  const [selectedLine, setSelectedLine] = useState(9);
  const [copied, setCopied] = useState(false);
  const [tests, setTests] = useState(SAMPLE_PROBLEM.testCases);

  const lines = useMemo(() => initialCode.split('\n'), []);

  const copyInputFormat = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_PROBLEM.inputFormat);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  const handleRunTests = () => {
    setTests([
      { id: '1', name: 'Simple Stream', status: 'passed' },
      { id: '2', name: 'Edge Thresholds', status: 'pending' },
    ]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className={UI.header}>
        <div className="flex items-center gap-4">
          <div className={UI.logoWrap}>
            <span className="text-white text-[28px] font-bold leading-none">E</span>
          </div>

          <h1 className={UI.brandText}>Elevate</h1>

          <div className="hidden md:block w-px h-8 bg-white/10 ml-2" />

          <span className="hidden md:block text-[13px] uppercase tracking-[0.18em] text-slate-300 font-semibold">
            Pure Coding Mode
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div
            className={`${UI.panelSoft} hidden sm:flex items-center gap-3 h-12 px-5 rounded-[18px]`}
          >
            <Clock3 className="w-5 h-5 text-[#75a3ff]" />
            <div className="font-mono text-[18px] font-semibold">
              <span>42</span>
              <span className="text-slate-500 px-1">:</span>
              <span>18</span>
            </div>
          </div>

          <button className="px-4 py-2 text-slate-300 hover:text-white transition-colors font-medium">
            Quit
          </button>

          <button onClick={onNext} className={UI.buttonPrimary}>
            Next Question
          </button>
        </div>
      </header>

      <main className="flex flex-1 min-h-0">
        <section className="flex-1 min-w-0 flex flex-col border-r border-white/10 bg-white/[0.015]">
          <div className="h-14 shrink-0 border-b border-white/10 bg-white/[0.02] flex items-center gap-3 px-2">
            <button
              onClick={() => setActiveTab('solution')}
              className={`h-10 px-4 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                activeTab === 'solution'
                  ? 'bg-[#2f6bff]/12 text-[#75a3ff] border border-[#2f6bff]/25'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              solution.py
            </button>

            <button
              onClick={() => setActiveTab('history')}
              className={`h-10 px-4 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                activeTab === 'history'
                  ? 'bg-[#2f6bff]/12 text-[#75a3ff] border border-[#2f6bff]/25'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <History className="w-4 h-4" />
              History
            </button>
          </div>

          <div className="flex-1 min-h-0 relative">
            {activeTab === 'solution' ? (
              <div className="absolute inset-0 overflow-auto">
                <div className="min-h-full">
                  <div className="flex">
                    <div className="w-[64px] shrink-0 pt-6 pb-8 pr-4 text-right text-slate-500 font-mono text-[15px] leading-10 select-none">
                      {lines.map((_, index) => (
                        <div key={index}>{index + 1}</div>
                      ))}
                    </div>

                    <pre className="m-0 flex-1 pr-8 pt-6 pb-8 font-mono text-[15px] leading-10 whitespace-pre-wrap">
                      {lines.map((line, index) => {
                        const lineNo = index + 1;
                        const isSelected = lineNo === selectedLine;

                        return (
                          <motion.div
                            key={lineNo}
                            onClick={() => setSelectedLine(lineNo)}
                            whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                            className={`px-4 cursor-pointer rounded-sm ${
                              isSelected ? 'bg-white/[0.04]' : ''
                            }`}
                          >
                            <span className="text-slate-200">
                              {line.split(/(\bimport\b|\bdef\b|\bfor\b|\bin\b|\breturn\b)/g).map((part, i) => {
                                if (
                                  part === 'import' ||
                                  part === 'def' ||
                                  part === 'for' ||
                                  part === 'return'
                                ) {
                                  return (
                                    <span key={i} className="text-[#8db5ff]">
                                      {part}
                                    </span>
                                  );
                                }

                                if (part === 'in') {
                                  return (
                                    <span key={i} className="text-[#c59bff]">
                                      {part}
                                    </span>
                                  );
                                }

                                if (
                                  part.includes('optimize_workflow') ||
                                  part.includes('np.log') ||
                                  part.includes('np.mean') ||
                                  part.includes('data_stream') ||
                                  part.includes('processed_data')
                                ) {
                                  return (
                                    <span key={i} className="text-[#f4d35e]">
                                      {part}
                                    </span>
                                  );
                                }

                                if (
                                  part.includes('"""Process incoming stream for peak efficiency"""')
                                ) {
                                  return (
                                    <span key={i} className="text-slate-500">
                                      {part}
                                    </span>
                                  );
                                }

                                return <span key={i}>{part}</span>;
                              })}
                            </span>
                          </motion.div>
                        );
                      })}
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full p-8 text-slate-400 font-mono text-sm">
                <div className="mb-4 text-white font-semibold">Revision History</div>

                <div className="space-y-3">
                  <div className={`${UI.panelSoft} rounded-xl p-4`}>
                    10:42 AM — Initial solution scaffold created.
                  </div>
                  <div className={`${UI.panelSoft} rounded-xl p-4`}>
                    10:46 AM — NumPy optimization imported.
                  </div>
                  <div className={`${UI.panelSoft} rounded-xl p-4`}>
                    10:49 AM — Mean return logic added.
                  </div>
                </div>
              </div>
            )}
          </div>

          <footer className="h-14 shrink-0 border-t border-white/10 bg-white/[0.02] px-4 flex items-center justify-between text-slate-400">
            <div className="flex items-center gap-5 text-sm">
              <span>UTF-8</span>
              <span>Python 3.10</span>
            </div>

            <div className="flex items-center gap-5 text-sm">
              <span>Line {selectedLine}, Col 34</span>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span>Connected</span>
              </div>
            </div>
          </footer>
        </section>

        <aside className={`w-[420px] shrink-0 ${UI.rightPanel} flex flex-col`}>
          <div className="flex-1 overflow-auto px-9 py-8">
            <div className="flex items-center gap-2 mb-7">
              <span className={UI.chipBlue}>{SAMPLE_PROBLEM.category}</span>
              <span className={UI.chipDark}>{SAMPLE_PROBLEM.difficulty}</span>
            </div>

            <h2 className="text-[32px] leading-tight font-bold mb-6 text-white">
              {SAMPLE_PROBLEM.title}
            </h2>

            <p className="text-slate-300 text-[17px] leading-10 mb-8">
              Given a continuous data stream of{' '}
              <span className="text-[#8db5ff] bg-[#1a2743] px-1.5 rounded-md">
                magnitude
              </span>{' '}
              and{' '}
              <span className="text-[#8db5ff] bg-[#1a2743] px-1.5 rounded-md">
                weight
              </span>{' '}
              pairs, implement an optimization algorithm that calculates the logarithmic
              variance across a sliding window.
            </p>

            <div className="mb-9">
              <h3 className="text-[20px] font-bold mb-5 text-white">Requirements</h3>

              <div className="space-y-5">
                {SAMPLE_PROBLEM.requirements.map((req, index) => (
                  <div key={index} className="flex items-start gap-4 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-[#75a3ff] mt-1 shrink-0" />
                    <span className="text-[16px] leading-8">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${UI.panel} rounded-[24px] px-6 py-5`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-slate-200">
                  Input Format
                </span>

                <button
                  onClick={copyInputFormat}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <pre className="m-0 font-mono text-[14px] text-[#8db5ff] whitespace-pre-wrap break-words">
                {SAMPLE_PROBLEM.inputFormat}
              </pre>

              {copied && (
                <div className="mt-3 text-xs text-emerald-400 font-medium">Copied</div>
              )}
            </div>
          </div>

          <div className="border-t border-white/10 bg-white/[0.02] px-6 py-6">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Test Results
              </span>

              <button
                onClick={handleRunTests}
                className="text-[#75a3ff] hover:text-white text-sm font-medium transition-colors"
              >
                Run All Tests
              </button>
            </div>

            <div className="space-y-4">
              {tests.map((test, index) => {
                const isPassed = test.status === 'passed';
                const isPending = test.status === 'pending';

                return (
                  <motion.div
                    key={test.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`${UI.panelSoft} rounded-xl px-4 py-4 flex items-center justify-between`}
                  >
                    <span className="text-[15px] text-slate-200">
                      Test Case {index + 1}: {test.name}
                    </span>

                    <span
                      className={`text-[13px] font-bold uppercase ${
                        isPassed
                          ? 'text-emerald-400'
                          : isPending
                            ? 'text-slate-400'
                            : 'text-rose-400'
                      }`}
                    >
                      {test.status}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={onNext} className={`${UI.buttonPrimary} flex items-center gap-2`}>
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}