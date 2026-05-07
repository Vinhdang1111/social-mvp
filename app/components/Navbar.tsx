"use client";
import { AppView, UserProfile } from "../page";
import { LayoutDashboard, Users, Bot, BarChart3, Zap, Flame, LogIn, LogOut } from "lucide-react";

interface Props {
  current: AppView;
  setView: (v: AppView) => void;
  user: UserProfile;
  isLoggedIn: boolean;
  onAuthClick: () => void;
  onSignOut: () => void;
}

const navItems = [
  { id: "dashboard" as AppView, label: "Dashboard", icon: LayoutDashboard },
  { id: "social" as AppView, label: "Cộng Đồng", icon: Users },
  { id: "mentor" as AppView, label: "AI Mentor", icon: Bot },
  { id: "analytics" as AppView, label: "Phân Tích", icon: BarChart3 },
];

export default function Navbar({ current, setView, user, isLoggedIn, onAuthClick, onSignOut }: Props) {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-6 py-3 border-b border-white/5 bg-[#0a0a0f]/90 backdrop-blur-xl">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">BuildOS</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                current === id
                  ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Right: streak + user */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 rounded-full px-2.5 py-1.5">
            <Flame size={13} className="text-orange-400" />
            <span className="text-orange-400 font-bold text-sm">{user.streak}</span>
          </div>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {user.name[0]}
              </div>
              <div className="hidden md:block">
                <p className="text-white text-sm font-medium leading-none">{user.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">Cấp {user.level} · {user.identity}</p>
              </div>
              <button
                onClick={onSignOut}
                title="Đăng xuất"
                className="hidden md:flex items-center gap-1 text-slate-500 hover:text-red-400 transition-colors ml-1 p-1.5 rounded-lg hover:bg-red-500/10"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              onClick={onAuthClick}
              className="flex items-center gap-1.5 bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/30 text-sm px-3 py-1.5 rounded-lg transition-all"
            >
              <LogIn size={14} />
              <span className="hidden md:inline">Đăng Nhập</span>
            </button>
          )}
        </div>
      </nav>

      {/* Mobile bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden flex border-t border-white/5 bg-[#0a0a0f]/95 backdrop-blur-xl z-50 safe-bottom">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2.5 text-xs transition-colors ${
              current === id ? "text-indigo-400" : "text-slate-500"
            }`}
          >
            <Icon size={18} />
            <span className="text-[10px]">{label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
