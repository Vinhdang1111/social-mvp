"use client";
import { useEffect, useState } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";
import { UserProfile } from "../page";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      else { setProfile(null); setLoading(false); }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (data) {
      // Auto-increment streak nếu last_active là hôm qua
      const today = new Date().toISOString().split("T")[0];
      const lastActive = data.last_active;
      let streak = data.streak ?? 0;

      if (lastActive !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
        if (lastActive === yesterday) {
          streak += 1;
        } else if (lastActive && lastActive < yesterday) {
          streak = 1; // streak bị đứt, reset
        }
        await supabase
          .from("profiles")
          .update({ streak, last_active: today })
          .eq("id", userId);
      }

      setProfile({
        name: data.name,
        path: data.path,
        identity: data.identity,
        level: data.level,
        xp: data.xp,
        streak,
        earnings: data.earnings,
      });
    }
    setLoading(false);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    await supabase.from("profiles").update(updates).eq("id", user.id);
    setProfile((prev) => prev ? { ...prev, ...updates } : null);
  };

  const signOut = () => supabase.auth.signOut();

  return { session, user, profile, loading, updateProfile, signOut, fetchProfile };
}
