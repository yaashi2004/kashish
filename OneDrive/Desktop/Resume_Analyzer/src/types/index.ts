export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
}

export interface Resume {
  id: string;
  userId: string;
  fileName: string;
  fileUrl: string;
  jobDetails: string;
  status: 'uploaded' | 'analyzing' | 'completed' | 'error';
  createdAt: string;
  updatedAt: string;
  feedback?: Feedback;
}

export interface Feedback {
  atsScore: number;
  contentScore: number;
  structureScore: number;
  overallScore: number;
  suggestions: string[];
}

export interface AIResponse {
  message: {
    content: string | Array<{ text: string }>;
  };
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string | Array<{ type: string; text?: string; puter_path?: string }>;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

export type AppView = 'landing' | 'auth' | 'dashboard' | 'upload' | 'analysis' | 'resume'; 