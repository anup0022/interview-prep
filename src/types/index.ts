export interface Topic {
  id: string;
  title: string;
  icon: string;
  color: string;
  accentColor: string;
  description: string;
  subtopics: Subtopic[];
  videos: VideoResource[];
  notes: Note[];
  questions: Question[];
}

export interface SubtopicStep {
  emoji: string;
  title: string;
  content: string;
  code?: string;
  language?: string;
  tip?: string;
}

export interface Subtopic {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  steps?: SubtopicStep[];
  keyPoints?: string[];
  codePractice?: string;
}

export interface VideoResource {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
  channel: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
}

export interface Question {
  id: string;
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MockQuestion {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  starterCode: string;
  testCases: TestCase[];
  hints: string[];
  solution: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface InterviewResult {
  questionId: string;
  title: string;
  passed: boolean;
  totalTests: number;
  passedTests: number;
  code: string;
  timeTaken: number;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
}

export interface Progress {
  [topicId: string]: {
    [subtopicId: string]: boolean;
  };
}

export interface Bookmark {
  topicId: string;
  subtopicId?: string;
  createdAt: string;
  targetDate?: string;
  completed: boolean;
  completedAt?: string;
}

export interface RecentInterviewQuestion {
  id: string;
  company: string;
  companyLogo: string;
  role: string;
  question: string;
  answer: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  date: string;
  source: string;
  sourceUrl: string;
  verified: boolean;
  tags: string[];
}
