import { useState, useCallback } from 'react';
import type { Note, Subject, ChatMessage } from '@/types';

const DEMO_NOTES: Note[] = [
  {
    id: 'note-1',
    subjectId: 'subj-1',
    filename: "Riya's DSA Notes - Trees.pdf",
    thumbnail: '🌳',
    dateUploaded: '2025-01-15',
    analyzed: true,
    type: 'pdf',
  },
  {
    id: 'note-2',
    subjectId: 'subj-1',
    filename: "Riya's DSA Notes - Graphs.jpg",
    thumbnail: '🕸️',
    dateUploaded: '2025-01-18',
    analyzed: true,
    type: 'image',
  },
];

const DEMO_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'user',
    content: "Can you explain recursion? I didn't understand the lecture today.",
    timestamp: '2025-01-20T10:00:00Z',
  },
  {
    id: 'msg-2',
    role: 'ai',
    content:
      "Okay so like, think of recursion as a Russian doll 🪆 — each call opens a smaller version of itself until you hit the base case. Check your notes pg 3, I drew the stack diagram there! → each doll = a function call → the tiniest doll = base case ∴ once you reach it, everything unwinds back up. eg. factorial(3) calls factorial(2) calls factorial(1) → boom, base case hit, now it all returns back up 💫",
    timestamp: '2025-01-20T10:00:05Z',
    styleMatchScore: 94,
  },
];

const DEMO_SUBJECTS: Subject[] = [
  {
    id: 'subj-1',
    name: 'Data Structures',
    icon: '🌳',
    color: '#8a5cff',
    seniorName: 'Riya',
    voiceProfile: {
      seniorName: 'Riya',
      graduationYear: '2024',
      explanationStyle: 'Analogies + Diagrams',
      shorthand: "Uses → for 'leads to', ∴ for 'therefore'",
      tone: 'Casual, encouraging, uses emojis',
      quirks: ['Russian doll analogies', 'References page numbers', 'Uses 💫 for emphasis'],
    },
    notes: DEMO_NOTES,
    chatHistory: DEMO_CHAT,
  },
];

export function useNotes() {
  const [subjects, setSubjects] = useState<Subject[]>(DEMO_SUBJECTS);
  const [activeSubjectId, setActiveSubjectId] = useState<string>('subj-1');

  const activeSubject = subjects.find((s) => s.id === activeSubjectId) || subjects[0];

  const addSubject = useCallback((name: string, seniorName: string) => {
    const id = `subj-${Date.now()}`;
    const newSubject: Subject = {
      id,
      name,
      icon: '📚',
      color: '#00ffd1',
      seniorName,
      voiceProfile: {
        seniorName,
        graduationYear: '2024',
        explanationStyle: 'Analyzing...',
        shorthand: 'Analyzing...',
        tone: 'Analyzing...',
        quirks: [],
      },
      notes: [],
      chatHistory: [],
    };
    setSubjects((prev) => [...prev, newSubject]);
    setActiveSubjectId(id);
  }, []);

  const addNote = useCallback(
    (filename: string, type: 'pdf' | 'image', thumbnail: string) => {
      const note: Note = {
        id: `note-${Date.now()}`,
        subjectId: activeSubjectId,
        filename,
        thumbnail,
        dateUploaded: new Date().toISOString().split('T')[0],
        analyzed: false,
        type,
      };
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === activeSubjectId ? { ...s, notes: [...s.notes, note] } : s
        )
      );
      return note;
    },
    [activeSubjectId]
  );

  const analyzeNote = useCallback(
    (noteId: string) => {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === activeSubjectId
            ? {
                ...s,
                notes: s.notes.map((n) =>
                  n.id === noteId ? { ...n, analyzed: true } : n
                ),
              }
            : s
        )
      );
    },
    [activeSubjectId]
  );

  const addMessage = useCallback(
    (message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
      const fullMessage: ChatMessage = {
        ...message,
        id: `msg-${Date.now()}`,
        timestamp: new Date().toISOString(),
      };
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === activeSubjectId
            ? { ...s, chatHistory: [...s.chatHistory, fullMessage] }
            : s
        )
      );
      return fullMessage;
    },
    [activeSubjectId]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === activeSubjectId
            ? { ...s, notes: s.notes.filter((n) => n.id !== noteId) }
            : s
        )
      );
    },
    [activeSubjectId]
  );

  return {
    subjects,
    activeSubject,
    activeSubjectId,
    setActiveSubjectId,
    addSubject,
    addNote,
    analyzeNote,
    addMessage,
    deleteNote,
  };
}
