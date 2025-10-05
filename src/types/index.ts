export type UserRole = 'MENTEE' | 'MENTOR';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export type OnboardingStatus = 'PENDING' | 'INCOMPLETE' | 'COMPLETE';

export interface User {
  id: string;
  clerkId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  imageUrl?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface MentorProfile {
  id: string;
  userId: string;
  headline: string;
  about: string;
  priceCents: number;
  skills: string[];
  ratingAvg: number;
  ratingCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
}

export interface AvailabilitySlot {
  id: string;
  mentorId: string;
  start: Date;
  end: Date;
  createdAt: Date;
}

export interface Booking {
  id: string;
  mentorId: string;
  menteeId: string;
  start: Date;
  end: Date;
  status: BookingStatus;
  videoRoomId?: string;
  stripePaymentIntentId?: string;
  createdAt: Date;
  updatedAt: Date;
  mentor?: MentorProfile;
  mentee?: User;
}

export interface Thread {
  id: string;
  mentorId: string;
  menteeId: string;
  lastMessageAt: Date;
  createdAt: Date;
  updatedAt: Date;
  mentor?: MentorProfile;
  mentee?: User;
  messages?: Message[];
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  body: string;
  createdAt: Date;
  sender?: User;
}

export interface Review {
  id: string;
  bookingId: string;
  mentorId: string;
  menteeId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
  mentor?: MentorProfile;
  mentee?: User;
}

export interface PayoutAccount {
  id: string;
  mentorId: string;
  stripeAccountId: string;
  onboardingStatus: OnboardingStatus;
  createdAt: Date;
  updatedAt: Date;
}
