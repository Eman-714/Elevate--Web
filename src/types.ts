// export interface TestCase {
//   id: string;
//   name: string;
//   status: "passed" | "failed" | "pending";
// }

// export interface Problem {
//   id: string;
//   title: string;
//   difficulty: "Easy" | "Medium" | "Hard";
//   category: string;
//   description: string;
//   requirements: string[];
//   inputFormat: string;
//   testCases: TestCase[];
// }

// export interface AISuggestion {
//   id: string;
//   type: "optimization" | "health" | "new_component";
//   title: string;
//   description: string;
//   codeSnippet?: string;
//   isNew?: boolean;
// }

// export type Screen = "login" | "pure" | "vibe" | "experience" | "results";

// // ====================== ADD THESE TWO AT THE BOTTOM ======================

// export interface Question {
//   id: string;
//   text: string;
//   timeLeft: string;
//   userCode: string;
// }

// export interface ChatMessage {
//   id: string;
//   role: "user" | "ai";
//   content: string;
//   timestamp?: Date;
// }
export interface TestCase {
  id: string;
  name: string;
  status: "passed" | "failed" | "pending";
}

export interface Problem {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  description: string;
  requirements: string[];
  inputFormat: string;
  testCases: TestCase[];
}

export interface AISuggestion {
  id: string;
  type: "optimization" | "health" | "new_component";
  title: string;
  description: string;
  codeSnippet?: string;
  isNew?: boolean;
}

// ====================== PURE CODING MODE TYPES ======================

export interface Question {
  id: string;
  text: string;
  timeLeft: number; // Changed to number (better for timer)
  userCode: string;
  correctAnswer: string; // Important for scoring
}

export interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}

// ✅ Result Storage for each question
export interface QuestionResult {
  questionId: string;
  score: number; // 10 = correct, 0 = wrong/timeout/blank
  userCode: string;
  status: "correct" | "wrong" | "timeout" | "blank";
}

// Full Test Result
export interface TestResults {
  totalQuestions: number;
  totalScore: number;
  maxScore: number;
  results: Record<string, number>; // questionId -> score (e.g. { "q1": 10, "q2": 0 })
  detailedResults: QuestionResult[]; // More detailed if needed later
  completedAt: Date;
}

// ====================== OTHER TYPES ======================

export type Screen = "login" | "pure" | "vibe" | "experience" | "results";
