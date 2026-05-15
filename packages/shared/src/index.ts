// ── User ──────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
  createdAt: Date;
}

// ── Thread ─────────────────────────────────────────────────────────────────
export type ThreadVisibility = "public" | "followers" | "mentioned";

export interface ThreadMedia {
  id: string;
  type: "image" | "video" | "gif";
  url: string;
  altText?: string;
  width?: number;
  height?: number;
}

export interface Thread {
  id: string;
  content: string;
  author: User;
  media: ThreadMedia[];
  likesCount: number;
  repliesCount: number;
  repostsCount: number;
  quotesCount: number;
  visibility: ThreadVisibility;
  replyTo?: string; // parent thread id
  rootThread?: string; // root of the chain
  createdAt: Date;
  updatedAt: Date;
  isLiked?: boolean;
  isReposted?: boolean;
}

// ── Create Thread ──────────────────────────────────────────────────────────
export interface CreateThreadPayload {
  content: string;
  media?: Omit<ThreadMedia, "id">[];
  visibility?: ThreadVisibility;
  replyTo?: string;
}

export interface CreateThreadResponse {
  success: boolean;
  thread?: Thread;
  error?: string;
}

// ── Feed ───────────────────────────────────────────────────────────────────
export interface FeedResponse {
  threads: Thread[];
  nextCursor?: string;
  hasMore: boolean;
}

// ── Reply Options ──────────────────────────────────────────────────────────
export interface ReplyOption {
  label: string;
  value: ThreadVisibility;
  description: string;
}

export const REPLY_OPTIONS: ReplyOption[] = [
  {
    label: "Semua orang",
    value: "public",
    description: "Siapa pun dapat membalas utas ini",
  },
  {
    label: "Profil yang kamu ikuti",
    value: "followers",
    description: "Hanya yang kamu ikuti yang dapat membalas",
  },
  {
    label: "Yang disebutkan saja",
    value: "mentioned",
    description: "Hanya yang disebutkan yang dapat membalas",
  },
];

// ── API Response Wrapper ───────────────────────────────────────────────────
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// ── Utility Types ──────────────────────────────────────────────────────────
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
