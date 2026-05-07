"use client";
import { UserProfile } from "../page";
import { TrendingUp, Flame, Zap, DollarSign, Target, Award, BarChart3 } from "lucide-react";

interface Props {
  user: UserProfile;
}

const weeklyData = [
  { day: "T2", tasks: 4, xp: 180, earnings: 12 },
  { day: "T3", tasks: 3, xp: 120, earnings: 0 },
  { day: "T4", tasks: 5, xp: 220, earnings: 45 },
  { day: "T5", tasks: 2, xp: 90, earnings: 0 },
  { day: "T6", tasks: 5, xp: 240, earnings: 80 },
  { day: "T7", tasks: 4, xp: 160, earnings: 35 },
  { day: "CN", tasks: 5, xp: 200, earnings: 75 },
];

const monthlyEarnings = [0, 0, 12, 0, 0, 45, 12, 80, 0, 0, 35, 75, 0, 0, 0, 12, 0, 0, 80, 0, 0, 0, 35, 0, 0, 75, 0, 0, 0, 80];

const badges = [
  { icon: "🔥", name: "Streak 7 Ngày", earned: true, desc: "7 ngày liên tiếp" },
  { icon: "⚡", name: "XP Rookie", earned: true, desc: "Đạt 1000 XP" },
  { icon: "💰", name: "Đồng Đầu Tiên", earned: true, desc: "Ghi nhận thu nhập đầu tiên" },
  { icon: "🎯", name: "Nhiệm Vụ Master", earned: true, desc: "Hoàn thành 10 nhiệm vụ" },
  { icon: "🚀", name: "Streak 14 Ngày", earned: false, desc: "14 ngày liên tiếp" },
  { icon: "🌟", name: "XP Builder", earned: false, desc: "Đạt 5000 XP" },
  { icon: "👑", name: "Streak 30 Ngày", earned: false, desc: "30 ngày liên tiếp" },
  { icon: "💎", name: "Thu Nhập Builder", earned: false, desc: "Kiếm được 500$" },
];

const maxTasks = Math.max(...weeklyData.map((d) => d.tasks));
const maxEarnings = Math.max(...weeklyData.map((d) => d.earnings));
const maxMonthly = Math.max(...monthlyEarnings);

export default function Analytics({ user }: Props) {
  const totalWeeklyXP = weeklyData.reduce((s, d) => s + d.xp, 0);
  const totalWeeklyTasks = weeklyData.reduce((s, d) => s + d.tasks, 0);
  const avgDailyTasks = (totalWeeklyTasks / 7).toFixed(1);
  const consistencyPct = Math.round((weeklyData.filter((d) => d.tasks >= 3).length / 7) * 100);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 md:pt-20 pb-24 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">
            <span className="gradient-text">Phân Tích</span> Của Bạn
          </h1>
          <p className="text-slate-400 text-sm">Tiến độ là động lực tốt nhất. Đây là những gì bạn đã xây dựng.</p>
        </div>

        {/* Chỉ số chính */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Ngày Liên Tiếp", value: user.streak, unit: "ngày", icon: Flame, color: "text-orange-400 border-orange-500/20 bg-orange-500/5" },
            { label: "Tổng XP", value: user.xp.toLocaleString(), unit: "XP", icon: Zap, color: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5" },
            { label: "Đã Kiếm", value: `${user.earnings}$`, unit: "USD", icon: DollarSign, color: "text-green-400 border-green-500/20 bg-green-500/5" },
            { label: "Kiên Trì", value: `${consistencyPct}%`, unit: "tỷ lệ", icon: Target, color: "text-purple-400 border-purple-500/20 bg-purple-500/5" },
          ].map(({ label, value, unit, icon: Icon, color }) => (
            <div key={label} className={`glass rounded-xl p-4 border ${color}`}>
              <Icon size={16} className={color.split(" ")[0] + " mb-2"} />
              <div className={`text-2xl font-black ${color.split(" ")[0]}`}>{value}</div>
              <div className="text-slate-400 text-xs">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Nhiệm vụ tuần */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <BarChart3 size={16} className="text-indigo-400" />
              Nhiệm Vụ Trong Tuần
            </h3>
            <div className="flex items-end gap-2 h-24 mb-3">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col justify-end h-full">
                  <div
                    className="w-full rounded-t-sm bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all duration-700"
                    style={{ height: `${Math.max((d.tasks / maxTasks) * 96, 4)}px` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex-1 text-center text-slate-500 text-xs">{d.day}</div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-slate-400">TB: {avgDailyTasks} nhiệm vụ/ngày</span>
              <span className="text-indigo-400 font-bold">{totalWeeklyTasks} tổng cộng</span>
            </div>
          </div>

          {/* Thu nhập tuần */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <DollarSign size={16} className="text-green-400" />
              Thu Nhập Trong Tuần
            </h3>
            <div className="flex items-end gap-2 h-24 mb-3">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col justify-end h-full">
                  <div
                    className={`w-full rounded-t-sm transition-all duration-700 ${d.earnings > 0 ? "bg-gradient-to-t from-green-600 to-green-400" : "bg-white/10"}`}
                    style={{ height: d.earnings > 0 ? `${Math.max((d.earnings / maxEarnings) * 96, 4)}px` : "4px" }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex-1 text-center text-slate-500 text-xs">{d.day}</div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-slate-400">Tuần này</span>
              <span className="text-green-400 font-bold">{weeklyData.reduce((s, d) => s + d.earnings, 0)}$</span>
            </div>
          </div>
        </div>

        {/* Bản đồ nhiệt thu nhập tháng */}
        <div className="glass rounded-2xl p-5 border border-white/5 mb-6">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-purple-400" />
            Bản Đồ Nhiệt Thu Nhập Tháng
          </h3>
          <div className="overflow-x-auto">
          <div className="grid gap-1 mb-2 min-w-[300px]" style={{ gridTemplateColumns: "repeat(15, 1fr)" }}>
            {monthlyEarnings.map((val, i) => (
              <div
                key={i}
                className="aspect-square rounded-sm transition-all"
                style={{
                  background: val > 0
                    ? `rgba(34, 197, 94, ${0.2 + (val / maxMonthly) * 0.8})`
                    : "rgba(255,255,255,0.04)",
                }}
                title={`Ngày ${i + 1}: ${val}$`}
              />
            ))}
          </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-white/5" /> Không có thu nhập
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm bg-green-500/60" /> Ngày có thu nhập
            </div>
          </div>
        </div>

        {/* Tiến độ mục tiêu 30 ngày */}
        <div className="glass rounded-2xl p-5 border border-white/5 mb-6">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <Target size={16} className="text-yellow-400" />
            Tiến Độ Mục Tiêu 30 Ngày
          </h3>
          <div className="space-y-4">
            {[
              { label: "Mục Tiêu Streak", current: user.streak, goal: 30, unit: "ngày", color: "from-orange-500 to-red-500" },
              { label: "Mục Tiêu XP", current: user.xp, goal: 10000, unit: "XP", color: "from-indigo-500 to-purple-500" },
              { label: "Mục Tiêu Thu Nhập", current: user.earnings, goal: 500, unit: "$", color: "from-green-500 to-emerald-500" },
              { label: "Nhiệm Vụ Hoàn Thành", current: totalWeeklyTasks * 4, goal: 150, unit: "nhiệm vụ", color: "from-purple-500 to-pink-500" },
            ].map(({ label, current, goal, unit, color }) => {
              const pct = Math.min((current / goal) * 100, 100);
              return (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{label}</span>
                    <span className="text-slate-400">{unit === "$" ? `${current}$` : current} / {unit === "$" ? `${goal}$` : `${goal} ${unit}`}</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${color} h-2 rounded-full transition-all duration-1000`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-right text-xs text-slate-500 mt-1">{Math.round(pct)}% hoàn thành</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Huy hiệu */}
        <div className="glass rounded-2xl p-5 border border-white/5">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <Award size={16} className="text-yellow-400" />
            Huy Hiệu & Thành Tích
          </h3>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {badges.map((b) => (
              <div
                key={b.name}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all ${
                  b.earned
                    ? "border-yellow-500/30 bg-yellow-500/10"
                    : "border-white/5 bg-white/2 opacity-40 grayscale"
                }`}
                title={b.desc}
              >
                <span className="text-2xl">{b.icon}</span>
                <span className="text-xs text-center text-slate-400 leading-tight">{b.name}</span>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-xs mt-3 text-center">
            {badges.filter((b) => b.earned).length}/{badges.length} huy hiệu đã đạt được
          </p>
        </div>

        {/* AI insight */}
        <div className="glass rounded-2xl p-5 mt-6 border border-indigo-500/20 bg-indigo-500/5">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🤖</span>
            <div>
              <p className="text-indigo-400 font-semibold text-sm mb-1">Nhận Xét Từ AI</p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Bạn kiên trì hơn <strong className="text-white">82% người mới bắt đầu</strong> ở giai đoạn này.
                Tốc độ thu nhập của bạn đang tăng — 100$ đầu tiên luôn là khó nhất.
                Tiếp tục show up thêm <strong className="text-white">18 ngày nữa</strong> và bạn sẽ có đủ dữ liệu để tối ưu hóa mạnh mẽ.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
