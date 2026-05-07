"use client";
import { useState, useEffect } from "react";
import { Zap, Flame, TrendingUp, Shield, ArrowRight, Star, Users, BarChart2, CheckCircle } from "lucide-react";

interface Props {
  onStart: () => void;
  onSkip: () => void;
  onLogin: () => void;
  isLoggedIn: boolean;
}

const testimonials = [
  { name: "Minh Tuấn", path: "Affiliate Builder", streak: 47, income: "12tr/tháng", text: "Lần đầu tiên tôi kiên trì được hơn 1 tháng. Kiếm được 10 triệu đầu tiên rồi.", avatar: "M" },
  { name: "Thu Hà", path: "AI Hustler", streak: 23, income: "6.8tr/tháng", text: "AI mentor giúp tôi ngừng nhảy ý tưởng. Cuối cùng cũng tập trung được.", avatar: "T" },
  { name: "Quang Đạt", path: "Trader Kỷ Luật", streak: 61, income: "31tr/tháng", text: "61 ngày kỷ luật trading. BuildOS cứu tài khoản của tôi.", avatar: "Q" },
];

const stats = [
  { label: "Builder Đang Hoạt Động", value: "12,847", icon: Users },
  { label: "Ngày Đến $ Đầu Tiên", value: "23 ngày", icon: TrendingUp },
  { label: "Tỷ Lệ Kiên Trì", value: "4.2x", icon: Shield },
  { label: "Tổng Thu Nhập", value: "$2.1M+", icon: BarChart2 },
];

export default function LandingPage({ onStart, onSkip, onLogin, isLoggedIn }: Props) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setCount((prev) => (prev < 12847 ? prev + 137 : prev));
    }, 20);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      {/* Top nav */}
      <nav className="relative flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-xl tracking-tight">BuildOS</span>
          <span className="text-xs text-indigo-400 bg-indigo-400/10 border border-indigo-400/20 px-2 py-0.5 rounded-full ml-1">BETA</span>
        </div>
        <div className="flex items-center gap-3">
          {!isLoggedIn && (
            <button onClick={onLogin} className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors">
              Đăng Nhập
            </button>
          )}
          <button onClick={onSkip} className="text-slate-400 hover:text-white text-sm transition-colors">
            Xem Demo →
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 mb-8">
          <Flame size={14} className="text-orange-400" />
          <span className="text-sm text-slate-300">{count.toLocaleString()} builder đang hoạt động hôm nay</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
          Hầu hết mọi người thất bại
          <br />
          không phải vì thiếu{" "}
          <span className="gradient-text">kiến thức.</span>
        </h1>
        <p className="text-2xl md:text-3xl text-slate-300 font-medium mb-4">
          Họ thất bại vì{" "}
          <span className="text-red-400 line-through">bỏ cuộc quá sớm.</span>
        </p>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12">
          BuildOS là công cụ kỷ luật AI của bạn — một hệ thống hành vi giúp bạn đủ kiên trì để thành công kiếm tiền online.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button
            onClick={onStart}
            className="group flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105"
          >
            Bắt Đầu Hành Trình
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onSkip}
            className="flex items-center justify-center gap-2 border border-white/10 text-white hover:bg-white/5 font-medium text-lg px-8 py-4 rounded-xl transition-all duration-200"
          >
            Xem Demo Dashboard
          </button>
        </div>
        <p className="text-slate-500 text-sm">Miễn phí để bắt đầu. Không cần thẻ tín dụng.</p>
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass rounded-xl p-5 text-center">
            <Icon size={20} className="text-indigo-400 mx-auto mb-2" />
            <div className="text-2xl font-black text-white">{value}</div>
            <div className="text-slate-400 text-sm">{label}</div>
          </div>
        ))}
      </div>

      {/* Dashboard preview mockup */}
      <div className="max-w-5xl mx-auto px-6 mb-20">
        <div className="glass rounded-2xl p-6 border border-indigo-500/20">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-slate-500 text-sm ml-2">buildos.app/dashboard</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {/* Streak widget */}
            <div className="col-span-1 bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-center">
              <div className="text-4xl mb-1">🔥</div>
              <div className="text-3xl font-black text-orange-400">47</div>
              <div className="text-slate-400 text-xs">Ngày Liên Tiếp</div>
            </div>
            {/* XP bar */}
            <div className="col-span-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4">
              <div className="flex justify-between mb-2">
                <span className="text-slate-300 text-sm font-medium">Cấp 5 — Affiliate Builder</span>
                <span className="text-indigo-400 text-sm">2,840 XP</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-2 mb-3">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full" style={{ width: "68%" }} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["Đăng nội dung", "Nghiên cứu ngách", "Tương tác 5 người"].map((task) => (
                  <div key={task} className="flex items-center gap-1.5 text-xs text-slate-400">
                    <CheckCircle size={12} className="text-green-400 flex-shrink-0" />
                    {task}
                  </div>
                ))}
              </div>
            </div>
            {/* Earnings */}
            <div className="col-span-1 bg-green-500/10 border border-green-500/20 rounded-xl p-4">
              <div className="text-green-400 text-xs mb-1">Tháng Này</div>
              <div className="text-2xl font-black text-white">5.8tr₫</div>
              <div className="text-slate-400 text-xs">+1tr tuần này</div>
            </div>
            {/* Consistency graph mini */}
            <div className="col-span-2 bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
              <div className="text-slate-300 text-xs mb-2">Kiên trì 7 ngày</div>
              <div className="flex items-end gap-1 h-10">
                {[60, 80, 45, 100, 90, 75, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-gradient-to-t from-purple-600 to-indigo-400 opacity-80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-5xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-black text-white text-center mb-12">
          Hệ điều hành của bạn để xây dựng{" "}
          <span className="gradient-text">thu nhập online</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Chọn Con Đường", desc: "AI gợi ý hướng đi phù hợp với kỹ năng, thời gian và ngân sách của bạn. Không còn mò mẫm.", icon: "🎯" },
            { step: "02", title: "Nhận Lộ Trình", desc: "Kế hoạch nhiệm vụ 30 ngày do AI tạo. Việc làm hằng ngày. Hướng đi rõ ràng. Không áp lực.", icon: "🗺️" },
            { step: "03", title: "Duy Trì Kiên Trì", desc: "Streak, XP, huy hiệu và AI giúp bạn xuất hiện mỗi ngày mà không bỏ cuộc.", icon: "⚡" },
          ].map(({ step, title, desc, icon }) => (
            <div key={step} className="glass glass-hover rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-slate-700/50 font-black text-5xl">{step}</div>
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-5xl mx-auto px-6 mb-20">
        <h2 className="text-2xl font-black text-white text-center mb-8">Người thật. Kết quả thật.</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass rounded-2xl p-6 transition-all duration-300 ${
                activeTestimonial === i ? "border-indigo-500/40 shadow-lg shadow-indigo-500/10" : "border-white/5"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} size={12} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">&quot;{t.text}&quot;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{t.name}</p>
                    <p className="text-slate-500 text-xs">{t.path}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-400 text-sm font-bold">{t.income}</p>
                  <p className="text-orange-400 text-xs">🔥 {t.streak} days</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-3xl mx-auto px-6 text-center pb-24">
        <div className="glass rounded-3xl p-12 border border-indigo-500/20">
          <div className="text-5xl mb-4">⚡</div>
          <h2 className="text-4xl font-black text-white mb-4">
            Tương lai của bạn được xây<br />
            <span className="gradient-text">từng ngày một.</span>
          </h2>
          <p className="text-slate-400 mb-8">Bắt đầu hôm nay. Kiên trì mỗi ngày. Thành công sẽ đến.</p>
          <button
            onClick={onStart}
            className="group flex items-center justify-center gap-3 mx-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xl px-10 py-5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:scale-105"
          >
            Bắt Đầu Ngày 1
            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
