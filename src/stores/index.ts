import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
}

interface CheckoutState {
  bookingDraft: {
    mentorId: string;
    start: string;
    end: string;
  } | null;
  setBookingDraft: (draft: CheckoutState['bookingDraft']) => void;
}

interface ChatState {
  activeThreadId: string | null;
  sending: boolean;
  setActiveThread: (threadId: string | null) => void;
  setSending: (sending: boolean) => void;
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  setUser: user => set({ user }),
}));

export const useCheckoutStore = create<CheckoutState>(set => ({
  bookingDraft: null,
  setBookingDraft: bookingDraft => set({ bookingDraft }),
}));

export const useChatStore = create<ChatState>(set => ({
  activeThreadId: null,
  sending: false,
  setActiveThread: activeThreadId => set({ activeThreadId }),
  setSending: sending => set({ sending }),
}));
