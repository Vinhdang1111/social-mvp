export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string;
          path: string;
          identity: string;
          level: number;
          xp: number;
          streak: number;
          earnings: number;
          last_active: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          name: string;
          path?: string;
          identity?: string;
          level?: number;
          xp?: number;
          streak?: number;
          earnings?: number;
          last_active?: string | null;
        };
        Update: {
          name?: string;
          path?: string;
          identity?: string;
          level?: number;
          xp?: number;
          streak?: number;
          earnings?: number;
          last_active?: string | null;
        };
        Relationships: [];
      };
      missions: {
        Row: {
          id: number;
          user_id: string;
          task: string;
          xp: number;
          done: boolean;
          time_est: string;
          date: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          task: string;
          xp: number;
          done?: boolean;
          time_est?: string;
          date?: string;
        };
        Update: { done?: boolean };
        Relationships: [];
      };
      posts: {
        Row: {
          id: number;
          user_id: string;
          content: string;
          type: string;
          likes: number;
          author_name: string;
          author_identity: string;
          author_streak: number;
          created_at: string;
        };
        Insert: {
          user_id: string;
          content: string;
          type: string;
          author_name: string;
          author_identity: string;
          author_streak: number;
          likes?: number;
        };
        Update: { likes?: number };
        Relationships: [];
      };
      post_likes: {
        Row: { id: number; post_id: number; user_id: string };
        Insert: { post_id: number; user_id: string };
        Update: Record<string, never>;
        Relationships: [];
      };
      journals: {
        Row: {
          id: number;
          user_id: string;
          content: string;
          mood: number | null;
          date: string;
          created_at: string;
        };
        Insert: { user_id: string; content: string; mood?: number | null; date?: string };
        Update: { content?: string; mood?: number | null };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
