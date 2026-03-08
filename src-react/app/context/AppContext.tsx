import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'student' | 'moderator' | 'mentor' | 'admin';

interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  points: number;
  streak: number;
}

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  viewMode: 'mobile' | 'web';
  studySessions: StudySession[];
  mockExams: MockExam[];
  mistakes: Mistake[];
  posts: Post[];
  resources: Resource[];
  studyGroups: StudyGroup[];
  roadmapItems: RoadmapItem[];
  calendarEvents: CalendarEvent[];
}

export interface StudySession {
  id: string;
  subject: string;
  topic: string;
  duration: number;
  date: string;
  notes?: string;
}

export interface MockExam {
  id: string;
  type: 'TYT' | 'AYT';
  date: string;
  subjects: {
    name: string;
    correct: number;
    incorrect: number;
    blank: number;
    net: number;
  }[];
  totalNet: number;
}

export interface Mistake {
  id: string;
  subject: string;
  topic: string;
  type: 'knowledge' | 'attention' | 'time';
  status: 'reviewed' | 'unreviewed';
  date: string;
  imageUrl?: string;
  notes?: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  authorRole: UserRole;
  subject: string;
  replies: number;
  upvotes: number;
  date: string;
  reported?: boolean;
}

export interface Resource {
  id: string;
  name: string;
  subject: string;
  targetAmount: number;
  currentProgress: number;
  startDate: string;
  status: 'active' | 'completed' | 'paused';
}

export interface StudyGroup {
  id: string;
  name: string;
  subject: string;
  members: string[];
  description: string;
  createdAt: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  completed: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  subject: string;
  startDate: string;
  endDate: string;
  location: string;
}

interface AppContextType {
  state: AppState;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (username: string, email: string, password: string) => void;
  setViewMode: (mode: 'mobile' | 'web') => void;
  addStudySession: (session: Omit<StudySession, 'id'>) => void;
  addMockExam: (exam: Omit<MockExam, 'id'>) => void;
  addMistake: (mistake: Omit<Mistake, 'id'>) => void;
  addPost: (post: Omit<Post, 'id' | 'author' | 'authorRole' | 'replies' | 'upvotes' | 'date'>) => void;
  addResource: (resource: Omit<Resource, 'id'>) => void;
  addStudyGroup: (group: Omit<StudyGroup, 'id'>) => void;
  addRoadmapItem: (item: Omit<RoadmapItem, 'id'>) => void;
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    user: null,
    isAuthenticated: false,
    viewMode: typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'web',
    studySessions: [],
    mockExams: [],
    mistakes: [],
    posts: [
      {
        id: '1',
        title: 'Kimya mol kavramı hakkında sorum var',
        content: 'Mol sayısını hesaplarken kütle/molar kütle formülünü kullanıyoruz ama...',
        author: 'student_user',
        authorRole: 'student',
        subject: 'Chemistry',
        replies: 5,
        upvotes: 12,
        date: '2026-03-02',
      },
      {
        id: '2',
        title: 'Türkçe cümle yapısı ipuçları',
        content: 'Cümle tahlilinde sürekli hata yapıyorum, önerileriniz var mı?',
        author: 'ayse_y',
        authorRole: 'student',
        subject: 'Turkish',
        replies: 8,
        upvotes: 20,
        date: '2026-03-01',
      },
    ],
    resources: [],
    studyGroups: [],
    roadmapItems: [],
    calendarEvents: [],
  });

  const login = (email: string, password: string) => {
    // Mock login - use admin@example.com for admin role
    const role: UserRole = email === 'admin@example.com' ? 'admin' : 
                           email === 'moderator@example.com' ? 'moderator' : 
                           email === 'mentor@example.com' ? 'mentor' : 
                           'student';
    
    setState(prev => ({
      ...prev,
      user: {
        id: '1',
        username: role === 'admin' ? 'admin_user' : 
                 role === 'moderator' ? 'moderator_user' : 
                 role === 'mentor' ? 'mentor_user' : 'demo_user',
        email,
        role,
        points: 450,
        streak: 7,
      },
      isAuthenticated: true,
    }));
  };

  const logout = () => {
    setState(prev => ({
      ...prev,
      user: null,
      isAuthenticated: false,
    }));
  };

  const register = (username: string, email: string, password: string) => {
    setState(prev => ({
      ...prev,
      user: {
        id: '1',
        username,
        email,
        role: 'student',
        points: 0,
        streak: 0,
      },
      isAuthenticated: true,
    }));
  };

  const setViewMode = (mode: 'mobile' | 'web') => {
    setState(prev => ({ ...prev, viewMode: mode }));
  };

  const addStudySession = (session: Omit<StudySession, 'id'>) => {
    setState(prev => ({
      ...prev,
      studySessions: [...prev.studySessions, { ...session, id: Date.now().toString() }],
    }));
  };

  const addMockExam = (exam: Omit<MockExam, 'id'>) => {
    setState(prev => ({
      ...prev,
      mockExams: [...prev.mockExams, { ...exam, id: Date.now().toString() }],
    }));
  };

  const addMistake = (mistake: Omit<Mistake, 'id'>) => {
    setState(prev => ({
      ...prev,
      mistakes: [...prev.mistakes, { ...mistake, id: Date.now().toString() }],
    }));
  };

  const addPost = (post: Omit<Post, 'id' | 'author' | 'authorRole' | 'replies' | 'upvotes' | 'date'>) => {
    if (!state.user) return;
    setState(prev => ({
      ...prev,
      posts: [...prev.posts, {
        ...post,
        id: Date.now().toString(),
        author: state.user!.username,
        authorRole: state.user!.role,
        replies: 0,
        upvotes: 0,
        date: new Date().toISOString().split('T')[0],
      }],
    }));
  };

  const addResource = (resource: Omit<Resource, 'id'>) => {
    setState(prev => ({
      ...prev,
      resources: [...prev.resources, { ...resource, id: Date.now().toString() }],
    }));
  };

  const addStudyGroup = (group: Omit<StudyGroup, 'id'>) => {
    setState(prev => ({
      ...prev,
      studyGroups: [...prev.studyGroups, { ...group, id: Date.now().toString() }],
    }));
  };

  const addRoadmapItem = (item: Omit<RoadmapItem, 'id'>) => {
    setState(prev => ({
      ...prev,
      roadmapItems: [...prev.roadmapItems, { ...item, id: Date.now().toString() }],
    }));
  };

  const addCalendarEvent = (event: Omit<CalendarEvent, 'id'>) => {
    setState(prev => ({
      ...prev,
      calendarEvents: [...prev.calendarEvents, { ...event, id: Date.now().toString() }],
    }));
  };

  return (
    <AppContext.Provider value={{
      state,
      login,
      logout,
      register,
      setViewMode,
      addStudySession,
      addMockExam,
      addMistake,
      addPost,
      addResource,
      addStudyGroup,
      addRoadmapItem,
      addCalendarEvent,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};