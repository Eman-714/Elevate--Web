import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bell,
  Bug,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCode2,
  FileJson,
  FolderOpen,
  GitBranch,
  HelpCircle,
  PanelLeftClose,
  Play,
  Search,
  Settings,
} from 'lucide-react';
import { UI } from '../uiTheme';

interface ExperienceCodeScreenProps {
  onNext: () => void;
}

const initialMainCode = `async function initializeAlgorithm(data) {
  // Initialize the matrix for processing
  const matrix = generateIdentityMatrix(data.length);

  try {
    await processNodes(matrix, async (node) => {
      // Apply custom logic based on task requirements
      if (node.active) {
        return await node.compute();
      }

      return null;
    });
  } catch (err) {
    console.error("Processing failed", err);
  }
}`;

const stylesCode = `.debugger-layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  min-height: 100vh;
}

.context-card {
  background: rgba(47, 107, 255, 0.08);
  border: 1px solid rgba(47, 107, 255, 0.25);
  border-radius: 20px;
}`;

type FileTab = 'main' | 'styles';
type BottomTab = 'terminal' | 'output' | 'debug';

export default function ExperienceCodeScreen({
  onNext,
}: ExperienceCodeScreenProps) {
  const [activeFile, setActiveFile] = useState<FileTab>('main');
  const [activeBottomTab, setActiveBottomTab] = useState<BottomTab>('terminal');
  const [reviewedSuggestion, setReviewedSuggestion] = useState(false);
  const [systemReady, setSystemReady] = useState(true);

  const editorCode = useMemo(() => {
    return activeFile === 'styles' ? stylesCode : initialMainCode;
  }, [activeFile]);

  const lineNumbers = useMemo(() => {
    return editorCode.split('\n').map((_, index) => index + 38);
  }, [editorCode]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <header className={UI.header}>
        <div className="flex items-center gap-6 min-w-0">
          <div className="flex items-center gap-4">
            <div className={UI.logoWrap}>
              <span className="text-white text-[28px] font-bold leading-none">E</span>
            </div>
            <h1 className={UI.brandText}>Elevate</h1>
          </div>

          <div className="hidden md:block w-px h-8 bg-white/10" />

          <nav className="hidden md:flex items-center gap-8 text-[15px]">
            <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
              <FolderOpen className="w-4 h-4" />
              <span>Project</span>
            </button>

            <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
              <GitBranch className="w-4 h-4" />
              <span>Symbols</span>
            </button>

            <button className="flex items-center gap-2 text-[#75a3ff] font-semibold border-b-2 border-[#4d8dff] pb-1">
              <Bug className="w-4 h-4" />
              <span>Debugger</span>
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`${UI.panelSoft} hidden lg:flex items-center gap-3 rounded-full px-4 h-12 min-w-[360px] text-slate-400`}
          >
            <Search className="w-4 h-4" />
            <span className="text-sm">Search commands or files (⌘K)</span>
          </div>

          <button className="w-10 h-10 rounded-full hover:bg-white/5 text-slate-400 flex items-center justify-center transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          <button className="w-10 h-10 rounded-full hover:bg-white/5 text-slate-400 flex items-center justify-center transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex flex-1 min-h-0">
        <aside className={`w-[68px] shrink-0 ${UI.sidebar} flex flex-col items-center py-5`}>
          <div className="flex flex-col items-center gap-5">
            <button className="w-11 h-11 rounded-2xl bg-[#2f6bff]/18 text-[#75a3ff] border border-[#2f6bff]/20 flex items-center justify-center">
              <FileCode2 className="w-5 h-5" />
            </button>

            <button className="w-11 h-11 rounded-2xl text-slate-500 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center">
              <Search className="w-5 h-5" />
            </button>

            <button className="w-11 h-11 rounded-2xl text-slate-500 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center">
              <Clock3 className="w-5 h-5" />
            </button>

            <button className="w-11 h-11 rounded-2xl text-slate-500 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center">
              <PanelLeftClose className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-auto">
            <button className="w-11 h-11 rounded-2xl text-slate-500 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>
        </aside>

        <section className="flex-1 min-w-0 flex flex-col bg-white/[0.015]">
          <div className="h-14 border-b border-white/10 bg-white/[0.02] flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveFile('main')}
                className={`h-11 px-5 rounded-t-lg border-b-2 text-sm font-semibold flex items-center gap-2 transition-all ${
                  activeFile === 'main'
                    ? 'border-[#4d8dff] text-white bg-white/[0.03]'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                <span className="text-[#f7b955] text-[12px]">JS</span>
                Main.js
              </button>

              <button
                onClick={() => setActiveFile('styles')}
                className={`h-11 px-5 rounded-t-lg border-b-2 text-sm font-semibold flex items-center gap-2 transition-all ${
                  activeFile === 'styles'
                    ? 'border-[#4d8dff] text-white bg-white/[0.03]'
                    : 'border-transparent text-slate-500 hover:text-slate-300'
                }`}
              >
                <span className="text-[#8db5ff] text-[12px]">CSS</span>
                styles.css
              </button>
            </div>

            <div className="hidden md:flex items-center gap-6 text-[12px] uppercase tracking-[0.16em] text-slate-500 font-semibold">
              <span>Ln 42, Col 18</span>
              <span>UTF-8</span>
              <span>JavaScript</span>
            </div>
          </div>

          <div className="flex-1 min-h-0 relative">
            <div className="absolute inset-0 overflow-auto">
              <div className="min-h-full">
                <div className="flex">
                  <div className="w-[64px] shrink-0 border-r border-white/10 pt-7 pb-8 text-right pr-4 text-slate-500 font-mono text-[15px] leading-10 select-none">
                    {lineNumbers.map((num) => (
                      <div key={num}>{num}</div>
                    ))}
                  </div>

                  <pre className="m-0 flex-1 px-8 pt-7 pb-8 font-mono text-[15px] leading-10 whitespace-pre-wrap text-slate-300">
                    {editorCode.split('\n').map((line, idx) => {
                      const tinted =
                        line.includes('async function') ||
                        line.includes('const ') ||
                        line.includes('return ') ||
                        line.includes('catch') ||
                        line.includes('await ') ||
                        line.includes('if ')
                          ? 'text-pink-400'
                          : line.includes('generateIdentityMatrix') ||
                              line.includes('processNodes') ||
                              line.includes('compute') ||
                              line.includes('console.error')
                            ? 'text-sky-400'
                            : line.includes('//')
                              ? 'text-slate-500'
                              : line.includes('"Processing failed"')
                                ? 'text-emerald-400'
                                : 'text-slate-300';

                      return (
                        <div key={`${activeFile}-${idx}`} className={tinted}>
                          {line || ' '}
                        </div>
                      );
                    })}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[220px] shrink-0 border-t border-white/10 bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-6 text-[13px] font-semibold uppercase tracking-[0.12em] mb-4">
              <button
                onClick={() => setActiveBottomTab('terminal')}
                className={activeBottomTab === 'terminal' ? 'text-[#75a3ff]' : 'text-slate-500'}
              >
                Terminal
              </button>
              <button
                onClick={() => setActiveBottomTab('output')}
                className={activeBottomTab === 'output' ? 'text-[#75a3ff]' : 'text-slate-500'}
              >
                Output
              </button>
              <button
                onClick={() => setActiveBottomTab('debug')}
                className={activeBottomTab === 'debug' ? 'text-[#75a3ff]' : 'text-slate-500'}
              >
                Debug Console
              </button>
            </div>

            {activeBottomTab === 'terminal' && (
              <div className="font-mono text-[14px] leading-8">
                <div className="text-emerald-400">√ Build successful in 450ms</div>
                <div className="text-slate-300">$ npm run watch</div>
                <div className="text-slate-500">[10:42:01 AM] File change detected: src/Main.js</div>
                <div className="text-slate-500">[10:42:02 AM] Starting incremental compilation...</div>
                <div className="text-white font-semibold">user@elevate-pro:~/projects _</div>
              </div>
            )}

            {activeBottomTab === 'output' && (
              <div className="h-full flex items-center text-slate-400 font-mono text-sm">
                Last execution output will appear here.
              </div>
            )}

            {activeBottomTab === 'debug' && (
              <div className="h-full flex items-center text-slate-400 font-mono text-sm">
                No active debug warnings. Breakpoints: 0
              </div>
            )}
          </div>
        </section>

        <aside className={`w-[340px] shrink-0 ${UI.rightPanel} flex flex-col relative`}>
          <div className="px-5 py-5 border-b border-white/10">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#75a3ff]" />
              <h2 className="text-[17px] font-bold">Tasks &amp; Context</h2>
            </div>
          </div>

          <div className="flex-1 overflow-auto px-5 py-5 space-y-7">
            <div>
              <p className="text-[#75a3ff] text-[12px] font-bold tracking-[0.18em] uppercase mb-4">
                Current Objective
              </p>

              <div className={`${UI.panel} rounded-[22px] px-4 py-4`}>
                <p className="text-[15px] leading-9 text-slate-100">
                  Implement the{' '}
                  <span className="text-[#8db5ff] font-semibold">
                    Dijkstra&apos;s Optimization
                  </span>{' '}
                  module within the node processing loop.
                </p>
              </div>
            </div>

            <div>
              <p className="text-slate-500 text-[12px] font-bold tracking-[0.18em] uppercase mb-4">
                Provided Context
              </p>

              <div className="space-y-4">
                <button
                  onClick={() => setActiveFile('main')}
                  className="w-full flex items-start gap-3 text-left hover:bg-white/5 rounded-xl p-2 transition-colors"
                >
                  <FileJson className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-slate-200 font-semibold">API_Schema.json</div>
                    <div className="text-slate-500 text-sm italic">read-only</div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveFile('styles')}
                  className="w-full flex items-start gap-3 text-left hover:bg-white/5 rounded-xl p-2 transition-colors"
                >
                  <FileCode2 className="w-5 h-5 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-slate-200 font-semibold">Utils.lib.js</div>
                    <div className="text-slate-500 text-sm italic">reference</div>
                  </div>
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className={`${UI.panel} rounded-[26px] p-5`}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-full bg-[#2f6bff]/20 flex items-center justify-center text-[#8db5ff]">
                  ✦
                </div>
                <h3 className="text-lg font-bold">Elevate AI</h3>
              </div>

              <p className="text-slate-300 leading-8 text-[15px]">
                {reviewedSuggestion
                  ? 'Memory optimization suggestion reviewed. Your debugger context has been synchronized with the active node processing flow.'
                  : `I noticed you're processing nodes asynchronously. Would you like me to optimize the memory allocation for large matrices?`}
              </p>

              <button
                onClick={() => {
                  setReviewedSuggestion(true);
                  setSystemReady(true);
                }}
                className="mt-5 w-full h-12 rounded-full bg-[#2f6bff] hover:brightness-110 text-white font-bold text-[15px] transition-all"
              >
                {reviewedSuggestion ? 'Suggestion Applied' : 'Review Suggestion'}
              </button>
            </motion.div>
          </div>

          <div className="px-5 pb-5 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-slate-300">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    systemReady ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <span>{systemReady ? 'System Ready' : 'System Busy'}</span>
              </div>

              <span className="text-slate-500">v4.2.0-stable</span>
            </div>
          </div>

          <div className="absolute right-5 bottom-16 flex flex-col items-center gap-4">
            <button
              onClick={onNext}
              className="w-16 h-16 rounded-full bg-[#2f6bff] hover:brightness-110 text-white flex items-center justify-center shadow-[0_14px_40px_-10px_rgba(47,107,255,0.55)] transition-all"
            >
              <Play className="w-7 h-7 ml-1" fill="currentColor" />
            </button>

            <button
              onClick={() => setSystemReady((prev) => !prev)}
              className="w-14 h-14 rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/5 transition-all flex items-center justify-center"
            >
              <ChevronRight className="w-6 h-6 rotate-90" />
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}