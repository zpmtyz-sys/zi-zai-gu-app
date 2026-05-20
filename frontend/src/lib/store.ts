import { create } from 'zustand';

interface User {
  id: string;
  phone: string;
  name: string;
  token: string;
}

interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
  setUser: (user: User | null) => void;
  logout: () => void;
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isLoggedIn: false,
  fontSize: 'normal',
  setUser: (user) => set({ user, isLoggedIn: !!user }),
  logout: () => set({ user: null, isLoggedIn: false }),
  setFontSize: (fontSize) => set({ fontSize }),
}));

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  conversationId: string | null;
  addMessage: (msg: ChatMessage) => void;
  setMessages: (msgs: ChatMessage[]) => void;
  setLoading: (loading: boolean) => void;
  setConversationId: (id: string | null) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isLoading: false,
  conversationId: null,
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  setMessages: (messages) => set({ messages }),
  setLoading: (isLoading) => set({ isLoading }),
  setConversationId: (conversationId) => set({ conversationId }),
  clearChat: () => set({ messages: [], conversationId: null }),
}));
