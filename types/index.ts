export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';
  aiPersona: {
    name: string;
    role: string;
    personality: string;
    goals: string[];
    mood?: string;
  };
  systemPrompt: string;
  isActive: boolean;
}

export interface Conversation {
  id: string;
  userId: string;
  scenarioId: string;
  startedAt: Date;
  endedAt?: Date;
  duration?: number;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
  messages?: Message[];
  feedback?: Feedback;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'USER' | 'ASSISTANT' | 'SYSTEM';
  content: string;
  audioUrl?: string;
  timestamp: Date;
}

export interface Feedback {
  id: string;
  conversationId: string;
  speechTempo?: number;
  fillerWords?: number;
  confidenceScore?: number;
  strategyScore?: number;
  emotionalScore?: number;
  overallScore?: number;
  transcript: string;
  aiSummary: string;
  suggestions: {
    strengths: string[];
    improvements: string[];
    tips: string[];
  };
  metrics: {
    wordsPerMinute: number;
    totalWords: number;
    pauseCount: number;
    averagePauseLength: number;
  };
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'FREE' | 'BASIC' | 'PRO' | 'ENTERPRISE';
  status: 'ACTIVE' | 'CANCELED' | 'PAST_DUE' | 'INCOMPLETE';
  currentPeriodEnd?: Date;
  sessionsUsed: number;
  sessionsLimit?: number;
}

export interface ConversationTurn {
  userInput: string;
  aiResponse: string;
  userAudioUrl?: string;
  aiAudioUrl?: string;
  timestamp: Date;
}

export interface AudioChunk {
  data: ArrayBuffer;
  timestamp: number;
}

export interface SessionConfig {
  scenarioId: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD' | 'EXPERT';
  language: string;
  userId: string;
}