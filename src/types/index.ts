export interface AppUser {
  uid: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Note {
  id: string;
  subjectId: string;
  filename: string;
  thumbnail: string;
  dateUploaded: string;
  analyzed: boolean;
  type: 'pdf' | 'image';
}

export interface VoiceProfile {
  seniorName: string;
  graduationYear: string;
  explanationStyle: string;
  shorthand: string;
  tone: string;
  quirks: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
  styleMatchScore?: number;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  seniorName: string;
  voiceProfile: VoiceProfile;
  notes: Note[];
  chatHistory: ChatMessage[];
}

export type Page = 'landing' | 'auth' | 'dashboard';

export type AuthMode = 'signin' | 'signup';
