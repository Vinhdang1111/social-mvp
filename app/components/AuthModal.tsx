"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { Zap, Eye, EyeOff, X, Loader2 } from "lucide-react";

interface Props {
  onClose: () => void;
  defaultTab?: "login" | "signup";
}

export default function AuthModal({ onClose, defaultTab = "signup" }: Props) {
  const [tab, setTab] = useState<"login" | "signup">(defaultTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (tab === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name: name || "Builder" } },
      });
      if (error) {
        setError(error.message);
      } else if (data.session) {
        // Email confirmation tắt → đã login ngay
        onClose();
      } else {
        // Email confirmation bật → cần verify email
        setSuccess("Kiểm tra email để xác nhận tài khoản!");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError("Email hoặc mật khẩu không đúng.");
      else onClose();
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-md glass rounded-2xl border border-white/10 p-8 shadow-2xl shadow-indigo-500/10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap size={17} className="text-white" />
          </div>
          <span className="font-black text-white text-xl">BuildOS</span>
        </div>

        {/* Tabs */}
        <div className="flex bg-white/5 rounded-xl p-1 mb-6">
          {(["signup", "login"] as const).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(""); setSuccess(""); }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                tab === t
                  ? "bg-indigo-500 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {t === "signup" ? "Đăng Ký" : "Đăng Nhập"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "signup" && (
            <div>
              <label className="text-slate-400 text-xs font-medium block mb-1.5">Tên của bạn</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Builder..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
              />
            </div>
          )}

          <div>
            <label className="text-slate-400 text-xs font-medium block mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ban@email.com"
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
            />
          </div>

          <div>
            <label className="text-slate-400 text-xs font-medium block mb-1.5">Mật khẩu</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                required
                minLength={6}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-11 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-indigo-500/60 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3 text-green-400 text-sm">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-all hover:scale-[1.02] disabled:scale-100"
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : tab === "signup" ? (
              "🚀 Tạo Tài Khoản"
            ) : (
              "Đăng Nhập"
            )}
          </button>
        </form>

        <p className="text-slate-600 text-xs text-center mt-4">
          {tab === "signup"
            ? "Đã có tài khoản? "
            : "Chưa có tài khoản? "}
          <button
            onClick={() => setTab(tab === "signup" ? "login" : "signup")}
            className="text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            {tab === "signup" ? "Đăng nhập" : "Đăng ký ngay"}
          </button>
        </p>
      </div>
    </div>
  );
}
