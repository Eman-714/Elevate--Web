// import React, { useState, useCallback, useRef, useEffect } from "react";
// import { Question, ChatMessage } from "../types";

// const INITIAL_QUESTIONS: Question[] = [
//   {
//     id: "q1",
//     text: "Write a program to print “Hello World”.",
//     timeLeft: "0:30",
//     userCode: "",
//   },
// ];

// const INITIAL_CHAT: ChatMessage[] = [];

// const PureCodeScreen: React.FC = () => {
//   const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
//   const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
//   const [chatInput, setChatInput] = useState("");
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

//   const chatEndRef = useRef<HTMLDivElement>(null);

//   // Attractive Header with hover effect
//   const handleNextQuestion = () => {
//     alert("✅ Code Submitted! Moving to next question (Demo)");
//     // Future: Save code + go to next question
//   };

//   const handleQuit = () => {
//     alert("Quit Pure Coding Mode");
//   };

//   const updateCode = (newCode: string) => {
//     setQuestions((prev) =>
//       prev.map((q, index) =>
//         index === currentQuestionIndex ? { ...q, userCode: newCode } : q,
//       ),
//     );
//   };

//   // Auto scroll chat
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatMessages]);

//   const currentQuestion = questions[currentQuestionIndex];

//   return (
//     <div className="min-h-screen bg-[#F8F9FA] flex flex-col overflow-hidden font-sans">
//       {/* Top Header */}
//       <div className="px-10 py-6 flex items-center justify-between border-b border-gray-200 bg-white">
//         <div>
//           <h1 className="text-3xl font-semibold text-gray-800">Elevate</h1>
//           <h2 className="text-5xl font-black tracking-tighter text-black mt-1">
//             PURE CODING MODE
//           </h2>
//         </div>

//         {/* Robot Icon */}
//         <div className="flex items-center gap-3">
//           <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
//             🤖
//           </div>
//           <div className="text-sm">
//             <p className="font-medium">AI Assistant</p>
//           </div>
//         </div>
//       </div>

//       <div className="flex flex-1 overflow-hidden">
//         {/* Main Coding Area */}
//         <div className="flex-1 flex flex-col p-10">
//           <div className="max-w-5xl mx-auto w-full">
//             {/* Question Header */}
//             <div className="flex justify-between items-center mb-6">
//               <div className="flex-1">
//                 <p className="text-xl font-medium text-gray-800 leading-relaxed">
//                   {currentQuestion.text}
//                 </p>
//               </div>

//               <div className="bg-white border border-gray-200 text-gray-600 px-6 py-2.5 rounded-3xl text-sm font-medium shadow-sm">
//                 Time Left: {currentQuestion.timeLeft}
//               </div>
//             </div>

//             {/* Big Code Editor */}
//             <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
//               <div className="bg-gray-50 px-6 py-3 border-b flex items-center gap-2">
//                 <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//                 <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//                 <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                 <span className="ml-4 text-sm text-gray-500 font-mono">
//                   python • main.py
//                 </span>
//               </div>

//               <textarea
//                 value={currentQuestion.userCode}
//                 onChange={(e) => updateCode(e.target.value)}
//                 placeholder="// Start writing your Python code here..."
//                 className="w-full h-[520px] p-8 text-[15px] leading-relaxed font-mono resize-none focus:outline-none bg-white"
//                 spellCheck="false"
//               />
//             </div>

//             {/* Bottom Buttons */}
//             <div className="flex justify-end gap-4 mt-8">
//               <button
//                 onClick={handleQuit}
//                 className="px-10 py-3.5 text-sm font-medium border border-gray-300 hover:bg-gray-100 rounded-2xl transition-all active:scale-95"
//               >
//                 Quit
//               </button>
//               <button
//                 onClick={handleNextQuestion}
//                 className="px-10 py-3.5 text-sm font-semibold bg-black text-white rounded-2xl hover:bg-gray-800 transition-all active:scale-95 shadow-lg"
//               >
//                 Next Question
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Right Sidebar - AI Chat (Partially visible as in your image) */}
//         <div className="w-96 border-l border-gray-200 bg-white flex flex-col">
//           <div className="p-5 border-b">
//             <h3 className="font-semibold text-lg flex items-center gap-2">
//               <span>🤖</span> AI Assistant
//             </h3>
//           </div>

//           <div className="flex-1 p-5 overflow-y-auto space-y-5 text-sm">
//             {chatMessages.length === 0 && (
//               <div className="text-center text-gray-400 mt-10">
//                 Ask AI anything about this question
//               </div>
//             )}

//             {chatMessages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`max-w-[85%] px-5 py-3.5 rounded-3xl ${
//                     msg.role === "user"
//                       ? "bg-black text-white"
//                       : "bg-gray-100 text-gray-800"
//                   }`}
//                 >
//                   <pre className="whitespace-pre-wrap">{msg.content}</pre>
//                 </div>
//               </div>
//             ))}
//             <div ref={chatEndRef} />
//           </div>

//           {/* Chat Input */}
//           <div className="p-5 border-t">
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 value={chatInput}
//                 onChange={(e) => setChatInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
//                 placeholder="Ask AI for help..."
//                 className="flex-1 bg-gray-100 border border-transparent focus:border-gray-300 rounded-3xl px-6 py-4 text-sm focus:outline-none transition-all"
//               />
//               <button
//                 onClick={handleSendChat}
//                 className="w-12 h-12 bg-black text-white rounded-3xl hover:bg-gray-800 transition-all"
//               >
//                 ↑
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   // Helper function for sending chat
//   function handleSendChat() {
//     if (!chatInput.trim()) return;

//     const userMsg: ChatMessage = {
//       id: Date.now().toString(),
//       role: "user",
//       content: chatInput,
//       timestamp: new Date(),
//     };

//     setChatMessages((prev) => [...prev, userMsg]);
//     setChatInput("");

//     // Simulate AI reply
//     setTimeout(() => {
//       const aiMsg: ChatMessage = {
//         id: (Date.now() + 1).toString(),
//         role: "ai",
//         content:
//           "Here's a clean solution for this problem:\n\nprint('Hello World')",
//         timestamp: new Date(),
//       };
//       setChatMessages((prev) => [...prev, aiMsg]);
//     }, 700);
//   }
// };

// export default PureCodeScreen;

// import React, { useState, useEffect, useRef } from "react";
// import { UI } from "../uiTheme";

// // TYPES
// type Question = {
//   id: string;
//   text: string;
//   timeLeft: number;
//   userCode: string;
//   correctAnswer: string;
// };

// type ChatMessage = {
//   id: string;
//   role: "user" | "ai";
//   content: string;
//   timestamp: Date;
// };

// // ✅ 10 QUESTIONS
// const INITIAL_QUESTIONS: Question[] = Array.from({ length: 10 }, (_, i) => ({
//   id: `q${i + 1}`,
//   text: `Question ${i + 1}: Write a simple print statement of Hello World.`,
//   timeLeft: 30,
//   userCode: "",
//   correctAnswer: "print('Hello World')",
// }));

// const PureCodeScreen: React.FC = () => {
//   const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

//   const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
//   const [chatInput, setChatInput] = useState("");

//   const currentQuestion = questions[currentQuestionIndex];

//   // ⏱️ TIMER
//   const [timeLeft, setTimeLeft] = useState(currentQuestion.timeLeft);
//   const [isTimeUp, setIsTimeUp] = useState(false);

//   // ✅ FEEDBACK STATE
//   const [status, setStatus] = useState<
//     "idle" | "correct" | "wrong" | "timeout"
//   >("idle");

//   useEffect(() => {
//     setTimeLeft(currentQuestion.timeLeft);
//     setIsTimeUp(false);
//     setStatus("idle");

//     const interval = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           setIsTimeUp(true);
//           setStatus("timeout");

//           // ⏩ Auto next after 1 sec
//           setTimeout(() => {
//             goNext();
//           }, 1000);

//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [currentQuestionIndex]);

//   const formatTime = (sec: number) => {
//     const m = Math.floor(sec / 60);
//     const s = sec % 60;
//     return `${m}:${s < 10 ? "0" : ""}${s}`;
//   };

//   // UPDATE CODE
//   const updateCode = (code: string) => {
//     setQuestions((prev) =>
//       prev.map((q, i) =>
//         i === currentQuestionIndex ? { ...q, userCode: code } : q,
//       ),
//     );
//   };

//   // ✅ COMPARE ANSWER
//   const checkAnswer = () => {
//     const user = currentQuestion.userCode.replace(/\s/g, "");
//     const correct = currentQuestion.correctAnswer.replace(/\s/g, "");

//     if (user === correct) {
//       setStatus("correct");
//     } else {
//       setStatus("wrong");
//     }
//   };

//   // NEXT QUESTION
//   const goNext = () => {
//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex((prev) => prev + 1);
//     } else {
//       alert("🎉 Test Completed!");
//     }
//   };

//   const handleNext = () => {
//     checkAnswer();

//     setTimeout(() => {
//       goNext();
//     }, 800);
//   };

//   // ================= CHAT =================

//   const chatEndRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatMessages]);

//   const handleSendChat = () => {
//     if (!chatInput.trim()) return;

//     const userMsg: ChatMessage = {
//       id: Date.now().toString(),
//       role: "user",
//       content: chatInput,
//       timestamp: new Date(),
//     };

//     setChatMessages((prev) => [...prev, userMsg]);
//     setChatInput("");

//     setTimeout(() => {
//       const aiMsg: ChatMessage = {
//         id: (Date.now() + 1).toString(),
//         role: "ai",
//         content: `Hint:\n${currentQuestion.correctAnswer}`,
//         timestamp: new Date(),
//       };
//       setChatMessages((prev) => [...prev, aiMsg]);
//     }, 500);
//   };

//   return (
//     <div className={`${UI.appBg} flex flex-col overflow-hidden`}>
//       {/* HEADER */}
//       <div className={`${UI.header} flex flex-col items-start justify-center`}>
//         <h1 className="text-2xl text-slate-300">Elevate</h1>
//         <h2 className="text-4xl font-black text-white">PURE CODING MODE</h2>
//       </div>

//       <div className="flex flex-1">
//         {/* LEFT */}
//         <div className="flex-1 p-10">
//           <div className={`max-w-5xl mx-auto p-6 rounded-3xl ${UI.panel}`}>
//             {/* QUESTION */}
//             <div className="flex justify-between mb-6">
//               <p className="text-white">{currentQuestion.text}</p>

//               <div
//                 className={`px-4 py-2 rounded-full text-sm border ${
//                   status === "timeout"
//                     ? "bg-red-500/10 text-red-400 border-red-500/30"
//                     : UI.chipDark
//                 }`}
//               >
//                 ⏱ {formatTime(timeLeft)}
//               </div>
//             </div>

//             {/* CODE BOX WITH COLOR STATES */}
//             <textarea
//               value={currentQuestion.userCode}
//               onChange={(e) => updateCode(e.target.value)}
//               disabled={isTimeUp}
//               className={`w-full h-[500px] p-6 font-mono rounded-2xl transition-all
//               ${
//                 status === "correct"
//                   ? "border-2 border-green-500 bg-green-500/5"
//                   : status === "wrong" || status === "timeout"
//                     ? "border-2 border-red-500 bg-red-500/5"
//                     : UI.input
//               }`}
//             />

//             {/* STATUS MESSAGE */}
//             {status === "correct" && (
//               <p className="text-green-400 mt-2">✅ Saved Successfully</p>
//             )}
//             {status === "wrong" && (
//               <p className="text-red-400 mt-2">❌ Wrong Answer</p>
//             )}
//             {status === "timeout" && (
//               <p className="text-red-400 mt-2">⛔ Time Out</p>
//             )}

//             {/* BUTTON */}
//             <div className="flex justify-end mt-6">
//               <button onClick={handleNext} className={UI.buttonPrimary}>
//                 Next Question
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT CHAT */}
//         <div className={`w-96 flex flex-col ${UI.rightPanel}`}>
//           <div className="p-5 border-b border-white/10 text-white">
//             🤖 AI Assistant (Q{currentQuestionIndex + 1})
//           </div>

//           <div className="flex-1 p-5 overflow-y-auto space-y-3">
//             {chatMessages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={msg.role === "user" ? "text-right" : "text-left"}
//               >
//                 <div className="inline-block bg-white/10 p-3 rounded-xl">
//                   {msg.content}
//                 </div>
//               </div>
//             ))}
//             <div ref={chatEndRef} />
//           </div>

//           <div className="p-4 border-t border-white/10 flex gap-2">
//             <input
//               value={chatInput}
//               onChange={(e) => setChatInput(e.target.value)}
//               className={`flex-1 px-3 py-2 ${UI.input}`}
//             />
//             <button
//               onClick={handleSendChat}
//               className="bg-blue-500 px-4 rounded-xl"
//             >
//               ↑
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PureCodeScreen;

// import React, { useState, useEffect, useRef } from "react";
// import { UI } from "../uiTheme";
// import { Question, ChatMessage, TestResults } from "../types";

// interface PureCodeScreenProps {
//   onComplete: (results: TestResults) => void;
//   onQuit: () => void;
// }

// const PureCodeScreen: React.FC<PureCodeScreenProps> = ({
//   onComplete,
//   onQuit,
// }) => {
//   const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
//   const [chatInput, setChatInput] = useState("");

//   const currentQuestion = questions[currentQuestionIndex];

//   const [timeLeft, setTimeLeft] = useState(currentQuestion.timeLeft);
//   const [isTimeUp, setIsTimeUp] = useState(false);
//   const [status, setStatus] = useState<
//     "idle" | "correct" | "wrong" | "timeout"
//   >("idle");

//   const [results, setResults] = useState<Record<string, number>>({});

//   // Timer
//   useEffect(() => {
//     setTimeLeft(currentQuestion.timeLeft);
//     setIsTimeUp(false);
//     setStatus("idle");

//     const interval = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           handleTimeUp();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [currentQuestionIndex]);

//   const handleTimeUp = () => {
//     setIsTimeUp(true);
//     setStatus("timeout");
//     recordScore(0);
//     setTimeout(goNext, 1200);
//   };

//   const formatTime = (sec: number) => {
//     const m = Math.floor(sec / 60);
//     const s = sec % 60;
//     return `${m}:${s < 10 ? "0" : ""}${s}`;
//   };

//   const updateCode = (code: string) => {
//     setQuestions((prev) =>
//       prev.map((q, i) =>
//         i === currentQuestionIndex ? { ...q, userCode: code } : q,
//       ),
//     );
//   };

//   const recordScore = (score: number) => {
//     setResults((prev) => ({ ...prev, [currentQuestion.id]: score }));
//   };

//   const checkAnswer = () => {
//     const user = currentQuestion.userCode.trim();
//     const correct = currentQuestion.correctAnswer.trim();
//     const isCorrect =
//       user === correct ||
//       user.replace(/\s/g, "") === correct.replace(/\s/g, "");

//     recordScore(isCorrect ? 10 : 0);
//     setStatus(isCorrect ? "correct" : "wrong");
//   };

//   const goNext = () => {
//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex((prev) => prev + 1);
//     }
//   };

//   const handleNext = () => {
//     checkAnswer();

//     setTimeout(() => {
//       if (currentQuestionIndex === questions.length - 1) {
//         const finalResults: TestResults = {
//           totalQuestions: questions.length,
//           totalScore: Object.values(results).reduce((a, b) => a + b, 0),
//           maxScore: questions.length * 10,
//           results,
//           detailedResults: questions.map((q) => ({
//             questionId: q.id,
//             score: results[q.id] || 0,
//             userCode: q.userCode,
//             status: (results[q.id] === 10 ? "correct" : "wrong") as any,
//           })),
//           completedAt: new Date(),
//         };
//         onComplete(finalResults);
//       } else {
//         goNext();
//       }
//     }, 800);
//   };

//   const handleQuit = () => {
//     if (!results[currentQuestion.id]) recordScore(0);
//     onQuit();
//   };

//   // Chat Auto Scroll
//   const chatEndRef = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatMessages]);

//   const handleSendChat = () => {
//     if (!chatInput.trim()) return;

//     const userMsg: ChatMessage = {
//       id: Date.now().toString(),
//       role: "user",
//       content: chatInput,
//       timestamp: new Date(),
//     };

//     setChatMessages((prev) => [...prev, userMsg]);
//     setChatInput("");

//     setTimeout(() => {
//       const aiMsg: ChatMessage = {
//         id: (Date.now() + 1).toString(),
//         role: "ai",
//         content: `Hint:\n${currentQuestion.correctAnswer}`,
//         timestamp: new Date(),
//       };
//       setChatMessages((prev) => [...prev, aiMsg]);
//     }, 600);
//   };

//   const isLastQuestion = currentQuestionIndex === questions.length - 1;

//   return (
//     <div
//       className={`${UI.pageBg} flex flex-col h-screen w-full overflow-hidden`}
//     >
//       {/* HEADER */}
//       <div
//         className={`${UI.header} flex flex-col items-start justify-center px-10 py-6`}
//       >
//         <h1 className="text-2xl text-slate-700">Elevate</h1>
//         <h2 className="text-4xl font-black text-slate-900">PURE CODING MODE</h2>
//       </div>

//       <div className="flex flex-1 overflow-hidden">
//         {/* LEFT SIDE - CODE */}
//         <div className="flex-1 p-10 overflow-auto">
//           <div className={`max-w-5xl mx-auto p-8 rounded-3xl ${UI.panel}`}>
//             <div className="flex justify-between items-start mb-6">
//               <p className="text-slate-800 text-lg leading-relaxed">
//                 {currentQuestion.text}
//               </p>
//               <div
//                 className={`px-5 py-2 rounded-full text-sm font-medium border bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:from-orange-600 hover:to-red-600 transition-all`}
//               >
//                 ⏱ {formatTime(timeLeft)}
//               </div>
//             </div>

//             <textarea
//               value={currentQuestion.userCode}
//               onChange={(e) => updateCode(e.target.value)}
//               disabled={isTimeUp}
//               className={`w-full h-[480px] p-6 font-mono text-sm rounded-2xl resize-none transition-all focus:outline-none
//                 ${
//                   status === "correct"
//                     ? "border-2 border-green-500 bg-green-50"
//                     : status === "wrong" || status === "timeout"
//                       ? "border-2 border-red-500 bg-red-50"
//                       : UI.input
//                 }`}
//               placeholder="Write your code here..."
//             />

//             {status === "correct" && (
//               <p className="text-green-600 mt-3 font-medium">
//                 ✅ Correct Answer
//               </p>
//             )}
//             {status === "wrong" && (
//               <p className="text-red-600 mt-3 font-medium">❌ Wrong Answer</p>
//             )}
//             {status === "timeout" && (
//               <p className="text-red-600 mt-3 font-medium">⛔ Time's Up</p>
//             )}

//             <div className="flex justify-end gap-4 mt-8">
//               <button
//                 onClick={handleQuit}
//                 className="px-8 py-3 rounded-2xl border border-red-500/50 text-red-600 hover:bg-red-50 transition-all font-medium"
//               >
//                 Quit Test
//               </button>
//               <button onClick={handleNext} className={UI.buttonPrimary}>
//                 {isLastQuestion ? "Submit Test" : "Next Question"}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE - CHAT */}
//         <div
//           className={`w-96 flex flex-col ${UI.rightPanel} border-l border-slate-200`}
//         >
//           <div className="p-5 border-b border-slate-200 bg-gradient-to-r from-gray-900 to-black text-white font-medium shadow-lg">
//             🤖 AI Assistant (Question {currentQuestionIndex + 1}/10)
//           </div>

//           <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-gradient-to-b from-gray-900/10 to-transparent">
//             {chatMessages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`max-w-[80%] p-4 rounded-2xl ${
//                     msg.role === "user"
//                       ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
//                       : "bg-gradient-to-r from-gray-800 to-gray-900 text-white border border-gray-700/50 shadow-lg backdrop-blur-sm"
//                   }`}
//                 >
//                   {msg.content}
//                 </div>
//               </div>
//             ))}
//             <div ref={chatEndRef} />
//           </div>

//           <div className="p-4 border-t border-gray-700/50 bg-gradient-to-r from-gray-900/50 to-black/50 backdrop-blur-sm">
//             <div className="flex gap-2">
//               <input
//                 value={chatInput}
//                 onChange={(e) => setChatInput(e.target.value)}
//                 onKeyPress={(e) => e.key === "Enter" && handleSendChat()}
//                 className={`flex-1 px-4 py-3 ${UI.input} rounded-2xl text-white placeholder:text-gray-300 bg-gray-800/80 border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 backdrop-blur-sm`}
//                 placeholder="Ask for hint..."
//               />
//               <button
//                 onClick={handleSendChat}
//                 className="bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-900 w-12 h-12 rounded-2xl flex items-center justify-center transition-all text-white shadow-lg hover:shadow-xl border border-gray-700/50"
//               >
//                 ↑
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const INITIAL_QUESTIONS: Question[] = Array.from({ length: 10 }, (_, i) => ({
//   id: `q${i + 1}`,
//   text: `Question ${i + 1}: Write a simple print statement of Hello World in Python.`,
//   timeLeft: 30,
//   userCode: "",
//   correctAnswer: "print('Hello World')",
// }));

// export default PureCodeScreen;

// import React, { useState, useEffect, useRef } from "react";
// import { UI } from "../uiTheme";
// import { Question, ChatMessage, TestResults } from "../types";

// interface PureCodeScreenProps {
//   onComplete: (results: TestResults) => void;
//   onQuit: () => void;
// }

// const PureCodeScreen: React.FC<PureCodeScreenProps> = ({
//   onComplete,
//   onQuit,
// }) => {
//   const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
//   const [chatInput, setChatInput] = useState("");

//   const currentQuestion = questions[currentQuestionIndex];

//   const [timeLeft, setTimeLeft] = useState(currentQuestion.timeLeft);
//   const [isTimeUp, setIsTimeUp] = useState(false);
//   const [status, setStatus] = useState<
//     "idle" | "correct" | "wrong" | "timeout"
//   >("idle");

//   // ✅ NEW: Stores FULL QUESTION OBJECTS with results
//   const [questionResults, setQuestionResults] = useState<Question[]>([]);

//   // Timer
//   useEffect(() => {
//     setTimeLeft(currentQuestion.timeLeft);
//     setIsTimeUp(false);
//     setStatus("idle");

//     const interval = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev <= 1) {
//           clearInterval(interval);
//           handleTimeUp();
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [currentQuestionIndex]);

//   const handleTimeUp = () => {
//     setIsTimeUp(true);
//     setStatus("timeout");
//     saveQuestionResult("timeout", 0);
//     setTimeout(goNext, 1200);
//   };

//   const formatTime = (sec: number) => {
//     const m = Math.floor(sec / 60);
//     const s = sec % 60;
//     return `${m}:${s < 10 ? "0" : ""}${s}`;
//   };

//   const updateCode = (code: string) => {
//     setQuestions((prev) =>
//       prev.map((q, i) =>
//         i === currentQuestionIndex ? { ...q, userCode: code } : q,
//       ),
//     );
//   };

//   // ✅ NEW: Save FULL QUESTION with result
//   const saveQuestionResult = (
//     resultStatus: "correct" | "wrong" | "timeout",
//     score: number,
//   ) => {
//     const completedQuestion: Question = {
//       ...currentQuestion,
//       score,
//       status: resultStatus,
//       timeUsed: currentQuestion.timeLeft - timeLeft, // How much time was used
//     };

//     setQuestionResults((prev) => {
//       // Replace if exists, add if new
//       const existsIndex = prev.findIndex((q) => q.id === currentQuestion.id);
//       if (existsIndex >= 0) {
//         const newResults = [...prev];
//         newResults[existsIndex] = completedQuestion;
//         return newResults;
//       }
//       return [...prev, completedQuestion];
//     });
//   };

//   const checkAnswer = () => {
//     const user = currentQuestion.userCode.trim();
//     const correct = currentQuestion.correctAnswer.trim();
//     const isCorrect =
//       user === correct ||
//       user.replace(/\s/g, "") === correct.replace(/\s/g, "");

//     const resultStatus = isCorrect ? "correct" : "wrong";
//     saveQuestionResult(resultStatus, isCorrect ? 10 : 0); // ✅ Saves FULL question
//     setStatus(resultStatus);
//   };

//   const goNext = () => {
//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex((prev) => prev + 1);
//     }
//   };

//   const handleNext = () => {
//     checkAnswer();

//     setTimeout(() => {
//       if (currentQuestionIndex === questions.length - 1) {
//         // ✅ FINAL RESULTS with FULL QUESTIONS
//         const finalResults: TestResults = {
//           totalQuestions: questions.length,
//           totalScore: questionResults.reduce(
//             (sum, q) => sum + (q.score || 0),
//             0,
//           ),
//           maxScore: questions.length * 10,
//           questionResults, // ✅ Array of FULL Question objects
//           detailedResults: questionResults, // Same as questionResults
//           completedAt: new Date(),
//         };
//         onComplete(finalResults);
//       } else {
//         goNext();
//       }
//     }, 800);
//   };

//   const handleQuit = () => {
//     // Save current question result if not saved
//     const existing = questionResults.find((q) => q.id === currentQuestion.id);
//     if (!existing) {
//       saveQuestionResult("timeout", 0);
//     }
//     onQuit();
//   };

//   // Chat Auto Scroll
//   const chatEndRef = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chatMessages]);

//   const handleSendChat = () => {
//     if (!chatInput.trim()) return;

//     const userMsg: ChatMessage = {
//       id: Date.now().toString(),
//       role: "user",
//       content: chatInput,
//       timestamp: new Date(),
//     };

//     setChatMessages((prev) => [...prev, userMsg]);
//     setChatInput("");

//     setTimeout(() => {
//       const aiMsg: ChatMessage = {
//         id: (Date.now() + 1).toString(),
//         role: "ai",
//         content: `Hint:\n${currentQuestion.correctAnswer}`,
//         timestamp: new Date(),
//       };
//       setChatMessages((prev) => [...prev, aiMsg]);
//     }, 600);
//   };

//   const isLastQuestion = currentQuestionIndex === questions.length - 1;

//   return (
//     <div
//       className={`${UI.pageBg} flex flex-col h-screen w-full overflow-hidden`}
//     >
//       {/* HEADER */}
//       <div
//         className={`${UI.header} flex flex-col items-start justify-center px-10 py-6`}
//       >
//         <h1 className="text-2xl text-slate-700">Elevate</h1>
//         <h2 className="text-4xl font-black text-slate-900">PURE CODING MODE</h2>
//       </div>

//       <div className="flex flex-1 overflow-hidden">
//         {/* LEFT SIDE - CODE */}
//         <div className="flex-1 p-10 overflow-auto">
//           <div className={`max-w-5xl mx-auto p-8 rounded-3xl ${UI.panel}`}>
//             <div className="flex justify-between items-start mb-6">
//               <p className="text-slate-800 text-lg leading-relaxed">
//                 {currentQuestion.text}
//               </p>
//               <div
//                 className={`px-5 py-2 rounded-full text-sm font-medium border bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:from-orange-600 hover:to-red-600 transition-all`}
//               >
//                 ⏱ {formatTime(timeLeft)}
//               </div>
//             </div>

//             <textarea
//               value={currentQuestion.userCode}
//               onChange={(e) => updateCode(e.target.value)}
//               disabled={isTimeUp}
//               className={`w-full h-[480px] p-6 font-mono text-sm rounded-2xl resize-none transition-all focus:outline-none
//                 ${
//                   status === "correct"
//                     ? "border-2 border-green-500 bg-green-50"
//                     : status === "wrong" || status === "timeout"
//                       ? "border-2 border-red-500 bg-red-50"
//                       : UI.input
//                 }`}
//               placeholder="Write your code here..."
//             />

//             {status === "correct" && (
//               <p className="text-green-600 mt-3 font-medium">
//                 ✅ Correct Answer
//               </p>
//             )}
//             {status === "wrong" && (
//               <p className="text-red-600 mt-3 font-medium">❌ Wrong Answer</p>
//             )}
//             {status === "timeout" && (
//               <p className="text-red-600 mt-3 font-medium">⛔ Time's Up</p>
//             )}

//             <div className="flex justify-end gap-4 mt-8">
//               <button
//                 onClick={handleQuit}
//                 className="px-8 py-3 rounded-2xl border border-red-500/50 text-red-600 hover:bg-red-50 transition-all font-medium"
//               >
//                 Quit Test
//               </button>
//               <button onClick={handleNext} className={UI.buttonPrimary}>
//                 {isLastQuestion ? "Submit Test" : "Next Question"}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* RIGHT SIDE - CHAT */}
//         <div
//           className={`w-96 flex flex-col ${UI.rightPanel} border-l border-slate-200`}
//         >
//           <div className="p-5 border-b border-slate-200 bg-gradient-to-r from-gray-900 to-black text-white font-medium shadow-lg">
//             🤖 AI Assistant (Question {currentQuestionIndex + 1}/10)
//           </div>

//           <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-gradient-to-b from-gray-900/10 to-transparent">
//             {chatMessages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
//               >
//                 <div
//                   className={`max-w-[80%] p-4 rounded-2xl ${
//                     msg.role === "user"
//                       ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
//                       : "bg-gradient-to-r from-gray-800 to-gray-900 text-white border border-gray-700/50 shadow-lg backdrop-blur-sm"
//                   }`}
//                 >
//                   {msg.content}
//                 </div>
//               </div>
//             ))}
//             <div ref={chatEndRef} />
//           </div>

//           <div className="p-4 border-t border-gray-700/50 bg-gradient-to-r from-gray-900/50 to-black/50 backdrop-blur-sm">
//             <div className="flex gap-2">
//               <input
//                 value={chatInput}
//                 onChange={(e) => setChatInput(e.target.value)}
//                 onKeyPress={(e) => e.key === "Enter" && handleSendChat()}
//                 className={`flex-1 px-4 py-3 ${UI.input} rounded-2xl text-white placeholder:text-gray-300 bg-gray-800/80 border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 backdrop-blur-sm`}
//                 placeholder="Ask for hint..."
//               />
//               <button
//                 onClick={handleSendChat}
//                 className="bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-900 w-12 h-12 rounded-2xl flex items-center justify-center transition-all text-white shadow-lg hover:shadow-xl border border-gray-700/50"
//               >
//                 ↑
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const INITIAL_QUESTIONS: Question[] = Array.from({ length: 10 }, (_, i) => ({
//   id: `q${i + 1}`,
//   text: `Question ${i + 1}: Write a simple print statement of Hello World in Python.`,
//   timeLeft: 30,
//   userCode: "",
//   correctAnswer: "print('Hello World')",
//   score: 0, // Added to Question type
//   status: "idle" as any, // Added to Question type
//   timeUsed: 0, // Added to Question type
// }));

// export default PureCodeScreen;

import React, { useState, useEffect, useRef } from "react";
import { UI } from "../uiTheme";
import { Question, ChatMessage, TestResults, QuestionResult } from "../types";

interface PureCodeScreenProps {
  onComplete: (results: TestResults) => void;
  onQuit: (results: TestResults) => void; // ✅ now also passes results
}

const PureCodeScreen: React.FC<PureCodeScreenProps> = ({
  onComplete,
  onQuit,
}) => {
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");

  const currentQuestion = questions[currentQuestionIndex];

  const [timeLeft, setTimeLeft] = useState(currentQuestion.timeLeft);
  const [isTimeUp, setIsTimeUp] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "correct" | "wrong" | "timeout"
  >("idle");

  const [questionResults, setQuestionResults] = useState<QuestionResult[]>([]);

  // ✅ Ref to always have latest results without stale closure
  const questionResultsRef = useRef<QuestionResult[]>([]);

  const updateResults = (newResults: QuestionResult[]) => {
    questionResultsRef.current = newResults;
    setQuestionResults(newResults);
  };

  // Timer
  useEffect(() => {
    setTimeLeft(currentQuestion.timeLeft);
    setIsTimeUp(false);
    setStatus("idle");

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestionIndex]);

  const handleTimeUp = () => {
    setIsTimeUp(true);
    setStatus("timeout");
    saveQuestionResult("timeout", 0);
    setTimeout(goNext, 1200);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const updateCode = (code: string) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === currentQuestionIndex ? { ...q, userCode: code } : q,
      ),
    );
  };

  // ✅ Returns the saved question so we can use it immediately (avoids stale state)
  const saveQuestionResult = (
    resultStatus: "correct" | "wrong" | "timeout" | "blank",
    score: number,
  ): QuestionResult => {
    const completedQuestion: QuestionResult = {
      questionId: currentQuestion.id,
      score,
      status: resultStatus,
      userCode: currentQuestion.userCode,
    };

    const prev = questionResultsRef.current;
    const existsIndex = prev.findIndex((q) => q.questionId === currentQuestion.id);
    let newResults: QuestionResult[];

    if (existsIndex >= 0) {
      newResults = [...prev];
      newResults[existsIndex] = completedQuestion;
    } else {
      newResults = [...prev, completedQuestion];
    }

    updateResults(newResults);
    return completedQuestion;
  };

  // ✅ Builds TestResults from a given array (avoids stale state on last question)
  const buildFinalResults = (resultsArray: QuestionResult[]): TestResults => {
    const resultsObj: Record<string, number> = {};
    resultsArray.forEach(r => {
      resultsObj[r.questionId] = r.score;
    });

    return {
      totalQuestions: questions.length,
      totalScore: resultsArray.reduce((sum, q) => sum + q.score, 0),
      maxScore: questions.length * 10,
      results: resultsObj,
      detailedResults: resultsArray,
      completedAt: new Date(),
    };
  };

  const checkAnswer = (): QuestionResult => {
    const user = currentQuestion.userCode.trim();
    const correct = currentQuestion.correctAnswer.trim();
    const isCorrect =
      user === correct ||
      user.replace(/\s/g, "") === correct.replace(/\s/g, "");

    const resultStatus = isCorrect ? "correct" : "wrong";
    setStatus(resultStatus);
    return saveQuestionResult(resultStatus, isCorrect ? 10 : 0);
  };

  const goNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    const lastSaved = checkAnswer();

    setTimeout(() => {
      if (currentQuestionIndex === questions.length - 1) {
        // ✅ Use ref-based results + last saved question to avoid stale state
        const allResults = questionResultsRef.current;
        const existsIndex = allResults.findIndex((q) => q.questionId === lastSaved.questionId);
        const finalArray =
          existsIndex >= 0 ? allResults : [...allResults, lastSaved];

        const finalResults = buildFinalResults(finalArray);
        onComplete(finalResults);
      } else {
        goNext();
      }
    }, 800);
  };

  // ✅ Quit — saves current question and goes to result page with partial results
  const handleQuit = () => {
    const existing = questionResultsRef.current.find(
      (q) => q.questionId === currentQuestion.id,
    );

    let finalArray = questionResultsRef.current;

    if (!existing) {
      const saved = saveQuestionResult("timeout", 0);
      finalArray = [...questionResultsRef.current];
      const exists = finalArray.find((q) => q.questionId === saved.questionId);
      if (!exists) finalArray = [...finalArray, saved];
    }

    const finalResults = buildFinalResults(finalArray);
    onQuit(finalResults);
  };

  // Chat Auto Scroll
  const chatEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleSendChat = () => {
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: chatInput,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: `Hint:\n${currentQuestion.correctAnswer}`,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div
      className={`${UI.pageBg} flex flex-col h-screen w-full overflow-hidden`}
    >
      {/* HEADER */}
      <div className="w-full px-12 py-8 bg-[#e7e7e7] border-b border-gray-300">
        <h1 className="text-[40px] leading-none font-medium text-black">Elevate</h1>
        <h2 className="mt-2 text-[56px] leading-none font-black tracking-tight text-black">
          PURE CODING MODE
        </h2>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT SIDE - CODE */}
        <div className="flex-1 p-10 flex flex-col min-h-0 bg-[#F8F9FA]">
          <div className={`max-w-5xl w-full mx-auto p-8 rounded-3xl ${UI.panel} flex flex-col flex-1 min-h-0 shadow-sm border border-gray-200`}>
            <div className="flex justify-between items-start mb-6 shrink-0">
              <p className="text-slate-800 text-lg leading-relaxed">
                {currentQuestion.text}
              </p>
              <div className="px-5 py-2 rounded-full text-sm font-medium border bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg whitespace-nowrap ml-4">
                ⏱ {formatTime(timeLeft)}
              </div>
            </div>

            <div className="flex-1 min-h-0 flex flex-col relative rounded-2xl overflow-hidden shadow-inner bg-white">
              <textarea
                value={currentQuestion.userCode}
                onChange={(e) => updateCode(e.target.value)}
                disabled={isTimeUp}
                className={`flex-1 w-full p-6 font-mono text-[15px] resize-none transition-all focus:outline-none text-black overflow-y-auto leading-relaxed
                  ${
                    status === "correct"
                      ? "border-2 border-green-500 bg-green-50"
                      : status === "wrong" || status === "timeout"
                        ? "border-2 border-red-500 bg-red-50"
                        : "border border-gray-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-400/10"
                  }`}
                placeholder="// Write your code here..."
                spellCheck="false"
              />
            </div>

            {status === "correct" && (
              <p className="text-green-600 mt-3 font-medium">
                ✅ Correct Answer
              </p>
            )}
            {status === "wrong" && (
              <p className="text-red-600 mt-3 font-medium">❌ Wrong Answer</p>
            )}
            {status === "timeout" && (
              <p className="text-red-600 mt-3 font-medium">⛔ Time's Up</p>
            )}

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={handleQuit}
                className="min-w-[180px] h-[44px] rounded-xl border border-black/40 bg-[#e8e8e8] text-[#3f3f3f] text-[22px] leading-none font-medium hover:bg-[#dddddd] transition-colors"
              >
                Quit
              </button>
              <button
                onClick={handleNext}
                className="min-w-[180px] h-[44px] rounded-xl border border-black/35 bg-[linear-gradient(145deg,#8a8a8a_0%,#3a3a3a_45%,#080808_100%)] text-white text-[22px] leading-none font-semibold hover:brightness-110 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]"
              >
                {isLastQuestion ? "Submit Test" : "Next Question"}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - CHAT */}
        <div className="w-96 flex flex-col border-l border-gray-300 bg-[#e7e7e7]">
          <div className="p-4 bg-[#e7e7e7]">
            <button
              type="button"
              className="mx-auto block px-8 py-2 rounded-lg border border-gray-300 bg-[#efefef] text-xs font-semibold text-[#333333] shadow-sm"
            >
              AI Suggestion
            </button>
          </div>

          <div className="flex-1 p-5 overflow-y-auto">
            <div className="min-h-full rounded-t-[40px] bg-[#efefef] p-8 space-y-6">
              {chatMessages.length === 0 && (
                <div className="text-[#5a5a5a] text-[20px] leading-[1.4] font-semibold">
                  Ask AI for hints for this question.
                </div>
              )}

              {chatMessages.map((msg) => (
                <div key={msg.id} className="text-[#4f4f4f]">
                  <pre
                    className={`whitespace-pre-wrap font-sans text-[24px] leading-[1.4] ${
                      msg.role === "user" ? "font-bold" : "font-semibold"
                    }`}
                  >
                    {msg.content}
                  </pre>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          </div>

          <div className="p-4 bg-[#e7e7e7]">
            <div className="flex gap-2">
              <input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendChat()}
                className="flex-1 px-4 py-3 rounded-xl text-[16px] text-[#3f3f3f] bg-white border border-gray-300 focus:outline-none focus:border-[#3a3a3a] focus:ring-2 focus:ring-[#3a3a3a]/15"
                placeholder="Ask for hint..."
              />
              <button
                onClick={handleSendChat}
                className="w-11 h-11 rounded-xl border border-black/35 bg-[linear-gradient(145deg,#8a8a8a_0%,#3a3a3a_45%,#080808_100%)] text-white text-lg font-semibold flex items-center justify-center hover:brightness-110 transition-all"
              >
                ↑
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const INITIAL_QUESTIONS: Question[] = Array.from({ length: 10 }, (_, i) => ({
  id: `q${i + 1}`,
  text: `Question ${i + 1}: Write a simple print statement of Hello World in Python.`,
  timeLeft: 30,
  userCode: "",
  correctAnswer: "print('Hello World')",
}));

export default PureCodeScreen;
