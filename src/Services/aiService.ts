// src/Services/aiService.ts

// ====================== AI SERVICE ======================

export interface AIQuestionRequest {
  count?: number;
  difficulty?: "Easy" | "Medium" | "Hard";
  category?: string;
}

export interface AIResponse {
  success: boolean;
  data?: any;
  error?: string;
}

class AIService {
  // TODO: Put your AI API Key here (OpenAI, Grok, Gemini, etc.)
  private apiKey: string = import.meta.env.VITE_AI_API_KEY || "";
  private baseURL: string = "https://api.openai.com/v1"; // Change according to your AI provider

  // Generate Coding Questions using AI
  async generateQuestions(request: AIQuestionRequest = {}): Promise<any[]> {
    const {
      count = 5,
      difficulty = "Easy",
      category = "Python Basics",
    } = request;

    try {
      console.log(`🤖 Generating ${count} ${difficulty} questions...`);

      // TODO: Connect real AI API call here
      // For now returning mock data (We will replace this later)

      const mockQuestions = [
        {
          id: `q_${Date.now()}_1`,
          text: "Write a program to print 'Hello World'.",
          timeLeft: "0:30",
          userCode: "",
        },
        {
          id: `q_${Date.now()}_2`,
          text: "Write a program to take a number as input and print it.",
          timeLeft: "0:30",
          userCode: "",
        },
        {
          id: `q_${Date.now()}_3`,
          text: "Write a program to check if a number is even or odd.",
          timeLeft: "0:45",
          userCode: "",
        },
      ];

      return mockQuestions.slice(0, count);
    } catch (error) {
      console.error("AI Question Generation Failed:", error);
      throw new Error("Failed to generate questions");
    }
  }

  // Get AI Suggestion / Chat Response
  async getAIResponse(
    userMessage: string,
    chatHistory: any[] = [],
  ): Promise<string> {
    try {
      console.log("🤖 Asking AI:", userMessage);

      // TODO: Replace with real API call later
      // Mock delay to feel real
      await new Promise((resolve) => setTimeout(resolve, 700));

      return (
        `🤖 Here's a helpful suggestion for your code:\n\n` +
        `You can try something like this:\n\n` +
        `print("Your code is being improved by AI!")\n\n` +
        `Let me know if you want me to explain it step by step.`
      );
    } catch (error) {
      console.error("AI Response Error:", error);
      return "Sorry, I couldn't get a response from AI right now. Please try again.";
    }
  }

  // Evaluate User's Code (Future Feature)
  async evaluateCode(questionId: string, userCode: string): Promise<any> {
    try {
      console.log(`Evaluating code for question: ${questionId}`);

      // TODO: Connect with real AI for code review
      return {
        success: true,
        score: 85,
        feedback: "Good attempt! Code is mostly correct but can be optimized.",
        passedTestCases: 2,
        totalTestCases: 3,
      };
    } catch (error) {
      console.error("Code Evaluation Failed:", error);
      throw error;
    }
  }

  // Set API Key (if needed later)
  setApiKey(key: string) {
    this.apiKey = key;
  }
}

// Export single instance
const aiService = new AIService();
export default aiService;
