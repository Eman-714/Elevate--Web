export interface TestCase {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'pending';
}

export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  description: string;
  requirements: string[];
  inputFormat: string;
  testCases: TestCase[];
}

export interface AISuggestion {
  id: string;
  type: 'optimization' | 'health' | 'new_component';
  title: string;
  description: string;
  codeSnippet?: string;
  isNew?: boolean;
}

export type Screen =
  | 'login'
  | 'pure'
  | 'vibe'
  | 'experience'
  | 'results';