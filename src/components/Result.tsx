import React from "react";
import { motion } from "motion/react";
import { UI } from "../uiTheme";
import { TestResults } from "../types";

interface ResultProps {
  results: TestResults;
  onNext: () => void;
}

const Result: React.FC<ResultProps> = ({ results, onNext }) => {
  const { totalScore, maxScore, detailedResults } = results;

  const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;

  // Badge logic based on percentage
  const getBadge = () => {
    if (percentage > 85) {
      return {
        label: "Great job!",
        sub: "High Rank in Pure Coding",
        // 🏅 Place your HIGH badge image here
        // img: "/badges/high.png"
      };
    } else if (percentage > 70) {
      return {
        label: "Good effort!",
        sub: "Medium Rank in Pure Coding",
        // 🏅 Place your MEDIUM badge image here
        // img: "/badges/medium.png"
      };
    } else if (percentage > 50) {
      return {
        label: "Keep going!",
        sub: "Normal Rank in Pure Coding",
        // 🏅 Place your NORMAL badge image here
        // img: "/badges/normal.png"
      };
    } else {
      return {
        label: "Keep practicing!",
        sub: "Beginner Rank in Pure Coding",
        // 🏅 Place your BEGINNER badge image here
        // img: "/badges/beginner.png"
      };
    }
  };

  const badge = getBadge();

  return (
    <div className={`${UI.pageBg} min-h-screen flex flex-col`}>
      {/* HEADER */}
      <div className="px-10 pt-8 pb-4">
        <p className="text-slate-500 text-sm font-medium tracking-wide">
          Elevate
        </p>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">
          Pure Coding Results
        </h1>
      </div>

      <div className="flex-1 px-10 pb-10 flex flex-col gap-6 max-w-5xl w-full mx-auto">
        {/* BADGE ROW */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-end gap-4"
        >
          {/* 🏅 Badge image placeholder — swap img tag when ready */}
          <div className="w-16 h-16 rounded-full bg-white/40 border border-white/30 backdrop-blur-sm flex items-center justify-center shadow-inner">
            {/* <img src={badge.img} alt="badge" className="w-full h-full object-contain" /> */}
            <span className="text-2xl">🏅</span>
          </div>
          <div>
            <p className="text-xl font-bold text-slate-900">{badge.label}</p>
            <p className="text-sm text-slate-500">{badge.sub}</p>
          </div>
        </motion.div>

        {/* SECTION LABEL */}
        <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
          Attempted Questions &amp; Scores
        </p>

        {/* RESULTS CARD */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`${UI.panel} rounded-[24px] overflow-hidden`}
        >
          {/* Question rows */}
          <div className="divide-y divide-slate-200/60">
            {detailedResults.map((q, index) => (
              <motion.div
                key={q.questionId}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + index * 0.05 }}
                className="flex items-center justify-between px-8 py-5"
              >
                <p className="text-slate-700 text-[15px] leading-snug max-w-[80%]">
                  Question {index + 1} ({q.status})
                </p>
                <span
                  className={`text-lg font-semibold min-w-[2rem] text-right ${
                    (q.score ?? 0) >= 8
                      ? "text-green-600"
                      : (q.score ?? 0) >= 5
                        ? "text-amber-500"
                        : "text-red-500"
                  }`}
                >
                  {q.score ?? 0}
                </span>
              </motion.div>
            ))}
          </div>

          {/* FOOTER ROW */}
          <div className="flex items-center justify-between px-8 py-5 border-t border-slate-300/60 bg-white/[0.06]">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-900 text-[15px]">
                Total Score:
              </span>
              <span className="text-slate-700 text-[15px]">{maxScore}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-900 text-[15px]">
                Your Score:
              </span>
              <span className="text-slate-700 text-[15px]">{totalScore}</span>
            </div>
          </div>
        </motion.div>

        {/* NEXT BUTTON */}
        <div className="flex justify-end mt-2">
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={onNext}
            className={`${UI.buttonPrimary} min-w-[140px]`}
          >
            NEXT
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Result;
