"use client";
export const dynamic = "force-dynamic";
import { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import OnboardingFlow from "./components/OnboardingFlow";
import Dashboard from "./components/Dashboard";
import SocialFeed from "./components/SocialFeed";
import AIMentor from "./components/AIMentor";
import Analytics from "./components/Analytics";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import { useAuth } from "./hooks/useAuth";
import { supabase } from "../lib/supabase";
import { Loader2 } from "lucide-react";

export type AppView = "landing" | "onboarding" | "dashboard" | "social" | "mentor" | "analytics";

export interface UserProfile {
  name: string;
  path: string;
  identity: string;
  level: number;
  xp: number;
  streak: number;
  earnings: number;
}

const defaultUser: UserProfile = {
  name: "Builder",
  path: "Tiếp Thị Liên Kết",
  identity: "Affiliate Builder",
  level: 3,
  xp: 2840,
  streak: 12,
  earnings: 247,
};

export default function App() {
  const { session, user: authUser, profile, loading, updateProfile, signOut } = useAuth();

  const [view, setView] = useState<AppView>(() => {
    if (typeof window === "undefined") return "landing";
    return (localStorage.getItem("bos_view") as AppView) ?? "landing";
  });
  const [localUser, setLocalUser] = useState<UserProfile>(defaultUser);
  const [onboardingDone, setOnboardingDone] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("bos_onboarded") === "true";
  });
  const [showAuth, setShowAuth] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("signup");

  // Persist view + onboarding state
  useEffect(() => { localStorage.setItem("bos_view", view); }, [view]);
  useEffect(() => { localStorage.setItem("bos_onboarded", String(onboardingDone)); }, [onboardingDone]);

  // Khi đã đăng nhập, sync profile từ Supabase
  useEffect(() => {
    if (profile) {
      setLocalUser(profile);
      const hasOnboarded = profile.xp > 0 || profile.streak > 0 || profile.path !== "Tiếp Thị Liên Kết";
      setOnboardingDone(hasOnboarded);
      if (view === "landing" || view === "onboarding") {
        setView(hasOnboarded ? "dashboard" : "onboarding");
      }
      setShowAuth(false);
    }
  }, [profile]);

  // User hiện tại = profile từ Supabase (nếu đăng nhập) hoặc local state
  const user = profile ?? localUser;

  const setUser = async (updated: UserProfile) => {
    setLocalUser(updated);
    if (authUser) await updateProfile(updated);
  };

  const handleStart = () => {
    if (!session) {
      setAuthTab("signup");
      setShowAuth(true);
    } else {
      setView("onboarding");
    }
  };

  const handleOnboardingComplete = async (profileData: Partial<UserProfile>) => {
    const merged = { ...user, ...profileData };
    setLocalUser(merged);
    if (authUser) {
      await supabase.from("profiles").update(profileData).eq("id", authUser.id);
    }
    setOnboardingDone(true);
    setView("dashboard");
  };

  const handleSkipToApp = () => {
    setOnboardingDone(true);
    setView("dashboard");
  };

  const handleSignOut = async () => {
    await signOut();
    localStorage.removeItem("bos_view");
    localStorage.removeItem("bos_onboarded");
    setView("landing");
    setOnboardingDone(false);
    setLocalUser(defaultUser);
  };

  const showNav = onboardingDone && view !== "landing" && view !== "onboarding";

  // Loading spinner khi đang kiểm tra session
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="text-indigo-400 animate-spin" />
          <p className="text-slate-400 text-sm">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {showAuth && (
        <AuthModal
          defaultTab={authTab}
          onClose={() => setShowAuth(false)}
        />
      )}

      {showNav && (
        <Navbar
          current={view}
          setView={setView}
          user={user}
          isLoggedIn={!!session}
          onAuthClick={() => { setAuthTab("login"); setShowAuth(true); }}
          onSignOut={handleSignOut}
        />
      )}

      {view === "landing" && (
        <LandingPage
          onStart={handleStart}
          onSkip={handleSkipToApp}
          onLogin={() => { setAuthTab("login"); setShowAuth(true); }}
          isLoggedIn={!!session}
        />
      )}
      {view === "onboarding" && (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      )}
      {view === "dashboard" && <Dashboard user={user} setUser={setUser} setView={setView} authUserId={authUser?.id} />}
      {view === "social" && <SocialFeed user={user} authUserId={authUser?.id} />}
      {view === "mentor" && <AIMentor user={user} />}
      {view === "analytics" && <Analytics user={user} />}
    </div>
  );
}
