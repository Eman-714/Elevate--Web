import React from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  History,
  Settings,
  LayoutGrid,
  Download,
  RefreshCcw,
  TrendingUp,
  Trophy,
  Bell,
  Verified,
} from 'lucide-react';
import { UI } from '../uiTheme';

interface ResultsProps {
  onRestart: () => void;
}

export default function Results({ onRestart }: ResultsProps) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <header className={UI.header}>
        <div className="flex items-center gap-4">
          <div className={UI.logoWrap}>
            <span className="text-white text-[28px] font-bold leading-none">E</span>
          </div>
          <h2 className={UI.brandText}>Elevate</h2>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            className="text-sm font-medium text-[#75a3ff] border-b-2 border-[#4d8dff] pb-1"
            href="#"
          >
            Overview
          </a>
          <a className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#">
            History
          </a>
          <a className="text-sm font-medium text-slate-400 hover:text-white transition-colors" href="#">
            Resources
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-white/5 text-slate-400">
            <Bell className="w-5 h-5" />
          </button>
          <div className="h-10 w-10 rounded-full bg-white/[0.05] flex items-center justify-center border border-white/10 text-white font-semibold">
            E
          </div>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${UI.panel} rounded-[28px] p-8 md:p-12 relative overflow-hidden`}
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#4d8dff]/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="text-center mb-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2f6bff]/15 border border-[#2f6bff]/20 text-[#75a3ff] text-xs font-bold uppercase tracking-wider mb-4">
                  <Verified className="w-4 h-4" /> Evaluation Complete
                </span>

                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                  Phenomenal Performance
                </h1>

                <p className="text-slate-300 text-lg max-w-md mx-auto">
                  You&apos;ve successfully completed Pure Code, Vibe Code, and
                  Experience Mode with excellent performance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className={`${UI.panelSoft} rounded-xl flex flex-col items-center justify-center p-6`}>
                  <span className="text-slate-400 text-sm font-medium mb-1">Final Score</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-[#75a3ff]">92</span>
                    <span className="text-slate-500 text-xl">/100</span>
                  </div>
                </div>

                <div className={`${UI.panelSoft} rounded-xl flex flex-col items-center justify-center p-6`}>
                  <span className="text-slate-400 text-sm font-medium mb-1">Accuracy</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-white">46</span>
                    <span className="text-slate-500 text-xl">/50</span>
                  </div>
                </div>

                <div className={`${UI.panelSoft} rounded-xl flex flex-col items-center justify-center p-6`}>
                  <span className="text-slate-400 text-sm font-medium mb-1">Time Invested</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-white">42</span>
                    <span className="text-slate-500 text-xl">min</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                {[
                  { label: 'Technical Proficiency', value: '98%' },
                  { label: 'Critical Analysis', value: '85%' },
                  { label: 'Problem Solving Speed', value: '92%' },
                ].map((item, idx) => (
                  <div className="space-y-2" key={item.label}>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-slate-300">{item.label}</span>
                      <span className="text-[#75a3ff] font-bold">{item.value}</span>
                    </div>

                    <div className="w-full h-3 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: item.value }}
                        transition={{ duration: 1, delay: 0.4 + idx * 0.2 }}
                        className="h-full bg-[#2f6bff] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
                <button className={`${UI.buttonPrimary} flex items-center justify-center gap-2`}>
                  <Download className="w-5 h-5" />
                  Download Detailed Report
                </button>

                <button
                  onClick={onRestart}
                  className={`${UI.buttonGhost} flex items-center justify-center gap-2`}
                >
                  <RefreshCcw className="w-5 h-5" />
                  Retake Assessment
                </button>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className={`${UI.panelSoft} rounded-xl p-6 flex items-start gap-4`}>
              <div className="bg-[#2f6bff]/20 p-3 rounded-lg text-[#75a3ff]">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white">Growth Milestone</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Your performance improved significantly across all coding
                  stages during this session.
                </p>
              </div>
            </div>

            <div className={`${UI.panelSoft} rounded-xl p-6 flex items-start gap-4`}>
              <div className="bg-[#2f6bff]/20 p-3 rounded-lg text-[#75a3ff]">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white">New Badge Earned</h4>
                <p className="text-sm text-slate-400 mt-1">
                  You&apos;ve unlocked the &quot;Architecture Master&quot;
                  achievement for this score.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <aside className="fixed left-0 top-1/2 -translate-y-1/2 ml-4 hidden xl:flex flex-col gap-4">
        <button className="p-3 bg-[#2f6bff] rounded-xl text-white shadow-xl shadow-[#2f6bff]/20">
          <LayoutGrid className="w-6 h-6" />
        </button>
        <button className="p-3 bg-white/[0.04] backdrop-blur-md rounded-xl text-slate-400 hover:text-white transition-colors border border-white/10">
          <BarChart3 className="w-6 h-6" />
        </button>
        <button className="p-3 bg-white/[0.04] backdrop-blur-md rounded-xl text-slate-400 hover:text-white transition-colors border border-white/10">
          <History className="w-6 h-6" />
        </button>
        <button className="p-3 bg-white/[0.04] backdrop-blur-md rounded-xl text-slate-400 hover:text-white transition-colors border border-white/10">
          <Settings className="w-6 h-6" />
        </button>
      </aside>
    </div>
  );
}