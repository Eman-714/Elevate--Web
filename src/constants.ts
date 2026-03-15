import { Problem, AISuggestion } from './types';

export const SAMPLE_PROBLEM: Problem = {
  id: 'stream-opt',
  title: 'Stream Optimization',
  difficulty: 'Medium',
  category: 'Algorithm',
  description: 'Given a continuous data stream of magnitude and weight pairs, implement an optimization algorithm that calculates the logarithmic variance across a sliding window.',
  requirements: [
    'Use NumPy vectorized operations for performance.',
    'Handle null magnitudes using zero-filling.',
    'Return the mean of the processed results.'
  ],
  inputFormat: '[{ "magnitude": 12.4, "weight": 0.8 }, ...]',
  testCases: [
    { id: '1', name: 'Simple Stream', status: 'passed' },
    { id: '2', name: 'Edge Thresholds', status: 'pending' }
  ]
};

export const INITIAL_SUGGESTIONS: AISuggestion[] = [
  {
    id: 'opt-1',
    type: 'optimization',
    title: 'Optimization Suggestion',
    description: 'You can use useMemo on line 6 to prevent unnecessary re-renders of the App component.',
  },
  {
    id: 'health-1',
    type: 'health',
    title: 'Code Health',
    description: 'Syntax is perfectly clean. Accessibility markers look good for the Editor component.',
  },
  {
    id: 'new-1',
    type: 'new_component',
    title: 'New Component Found',
    description: "I've generated a boilerplate for your VibeContainer layout. Want to see it?",
    isNew: true
  }
];