"use client";
import { useState, useEffect, useRef } from "react";
import { UserProfile, AppView } from "../page";
import { supabase } from "../../lib/supabase";
import { Flame, Zap, DollarSign, CheckCircle, Circle, Timer, TrendingUp, MessageSquare, Trophy, Plus, Save, Lock } from "lucide-react";

interface Props {
  user: UserProfile;
  setUser: (u: UserProfile) => void;
  setView: (v: AppView) => void;
  authUserId?: string;
}

type Mission = { id: number; task: string; xp: number; done: boolean; time: string };

const missionsByPath: Record<string, Mission[]> = {
  "Trading": [
    { id: 1, task: "Phân tích 1 chart và viết nhận xét", xp: 50, done: false, time: "15 phút" },
    { id: 2, task: "Ghi lại 1 setup trade vào journal", xp: 40, done: false, time: "10 phút" },
    { id: 3, task: "Review lại trade hôm qua — lỗi & bài học", xp: 30, done: false, time: "15 phút" },
    { id: 4, task: "Đặt mức risk tối đa cho ngày hôm nay", xp: 20, done: false, time: "5 phút" },
    { id: 5, task: "Đọc 1 bài phân tích thị trường", xp: 15, done: false, time: "10 phút" },
  ],
  "Tiếp Thị Liên Kết": [
    { id: 1, task: "Đăng 1 nội dung review sản phẩm", xp: 50, done: false, time: "20 phút" },
    { id: 2, task: "Nghiên cứu 1 sản phẩm affiliate tiềm năng", xp: 30, done: false, time: "15 phút" },
    { id: 3, task: "Trả lời 5 comment hoặc inbox", xp: 20, done: false, time: "10 phút" },
    { id: 4, task: "Viết 3 hook nội dung cho ngày mai", xp: 40, done: false, time: "20 phút" },
    { id: 5, task: "Kiểm tra click & conversion hôm nay", xp: 15, done: false, time: "5 phút" },
  ],
  "YouTube": [
    { id: 1, task: "Quay hoặc edit 1 đoạn video", xp: 50, done: false, time: "30 phút" },
    { id: 2, task: "Nghiên cứu 3 video viral trong ngách", xp: 30, done: false, time: "20 phút" },
    { id: 3, task: "Viết script hoặc outline cho video tiếp theo", xp: 40, done: false, time: "20 phút" },
    { id: 4, task: "Trả lời comment trên kênh", xp: 20, done: false, time: "10 phút" },
    { id: 5, task: "Tối ưu thumbnail hoặc title 1 video cũ", xp: 15, done: false, time: "10 phút" },
  ],
  "Kinh Doanh AI": [
    { id: 1, task: "Build hoặc cải thiện 1 tính năng AI tool", xp: 50, done: false, time: "30 phút" },
    { id: 2, task: "Test 1 prompt mới và ghi lại kết quả", xp: 30, done: false, time: "15 phút" },
    { id: 3, task: "Tìm 1 use case mới cho AI trong ngách của bạn", xp: 40, done: false, time: "20 phút" },
    { id: 4, task: "Chia sẻ 1 tip AI lên mạng xã hội", xp: 20, done: false, time: "10 phút" },
    { id: 5, task: "Đọc 1 bài về AI trend mới nhất", xp: 15, done: false, time: "10 phút" },
  ],
  "Freelancing": [
    { id: 1, task: "Gửi 3 proposal cho khách hàng tiềm năng", xp: 50, done: false, time: "30 phút" },
    { id: 2, task: "Cải thiện 1 phần trong portfolio", xp: 40, done: false, time: "20 phút" },
    { id: 3, task: "Học 1 kỹ năng mới trong 20 phút", xp: 30, done: false, time: "20 phút" },
    { id: 4, task: "Follow up 1 khách hàng cũ hoặc lead", xp: 20, done: false, time: "10 phút" },
    { id: 5, task: "Đăng 1 bài showcase công việc", xp: 15, done: false, time: "10 phút" },
  ],
  "TikTok Content": [
    { id: 1, task: "Quay và đăng 1 video TikTok hôm nay", xp: 50, done: false, time: "20 phút" },
    { id: 2, task: "Research 5 trend đang viral", xp: 30, done: false, time: "15 phút" },
    { id: 3, task: "Tương tác với 10 video trong ngách", xp: 20, done: false, time: "10 phút" },
    { id: 4, task: "Viết hook cho 3 video tiếp theo", xp: 40, done: false, time: "15 phút" },
    { id: 5, task: "Phân tích 1 video của bạn — tại sao reach thấp/cao", xp: 15, done: false, time: "10 phút" },
  ],
  "Dropshipping": [
    { id: 1, task: "Research 3 sản phẩm winning tiềm năng", xp: 50, done: false, time: "20 phút" },
    { id: 2, task: "Tối ưu 1 ad đang chạy hoặc tạo ad mới", xp: 40, done: false, time: "25 phút" },
    { id: 3, task: "Kiểm tra đơn hàng và fulfillment hôm nay", xp: 20, done: false, time: "10 phút" },
    { id: 4, task: "Đọc và trả lời review của khách", xp: 15, done: false, time: "10 phút" },
    { id: 5, task: "Phân tích data store: CTR, ROAS, AOV", xp: 30, done: false, time: "15 phút" },
  ],
};

const aiMessages = [
  "Bạn kiên trì hơn 82% người mới bắt đầu trong tuần này. Tiếp tục phát huy.",
  "Sản lượng nội dung của bạn đang cải thiện. Ngày 12 — bạn đã vượt qua giai đoạn bỏ cuộc đầu tiên.",
  "Hầu hết mọi người bỏ cuộc trước ngày 14. Bạn đang ở top đầu rồi đó.",
];

const recentWins = [
  { user: "Bạn", win: "Link affiliate đầu tiên được click!", time: "2 giờ trước", xp: 100 },
  { user: "Minh Tuấn", win: "Đạt 5 triệu tháng này", time: "4 giờ trước", xp: 200 },
  { user: "Thu Hà", win: "Streak 30 ngày đạt được!", time: "6 giờ trước", xp: 500 },
];

interface Toast {
  id: number;
  text: string;
  color: string;
}

export default function Dashboard({ user, setUser, setView, authUserId }: Props) {
  const pathMissions = missionsByPath[user.path] ?? missionsByPath["Tiếp Thị Liên Kết"];
  const [missions, setMissions] = useState<Mission[]>(pathMissions);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSecs, setTimerSecs] = useState(25 * 60);
  const [mood, setMood] = useState<number | null>(null);
  const [journal, setJournal] = useState("");
  const [journalSaved, setJournalSaved] = useState(false);
  const [aiMsg] = useState(aiMessages[Math.floor(Math.random() * aiMessages.length)]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Reset missions khi path thay đổi
  useEffect(() => {
    const newMissions = missionsByPath[user.path] ?? missionsByPath["Tiếp Thị Liên Kết"];
    setMissions(newMissions.map(m => ({ ...m, done: false })));
  }, [user.path]);

  // Unlock tính năng sau khi hoàn thành ít nhất 1 nhiệm vụ
  const featuresUnlocked = missions.some((m) => m.done);

  // Streak calendar dùng user.streak thực tế
  const monthlyStreak = Array.from({ length: 31 }, (_, i) => i < user.streak);

  const completedMissions = missions.filter((m) => m.done).length;
  const xpEarned = missions.filter((m) => m.done).reduce((s, m) => s + m.xp, 0);
  const xpToNext = 4000;

  // Hiển thị toast notification
  const showToast = (text: string, color: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, text, color }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2500);
  };

  // Timer countdown
  useEffect(() => {
    if (timerActive && timerSecs > 0) {
      timerRef.current = setInterval(() => setTimerSecs((s) => s - 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (timerSecs === 0) {
        setTimerActive(false);
        showToast("🍅 Pomodoro hoàn thành! Nghỉ ngơi 5 phút.", "bg-indigo-500");
      }
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [timerActive, timerSecs]);

  const toggleMission = async (id: number) => {
    let xpDelta = 0;
    let completing = false;
    let missionXp = 0;
    const updated = missions.map((m) => {
      if (m.id === id) {
        completing = !m.done;
        xpDelta = m.done ? -m.xp : m.xp;
        missionXp = m.xp;
        return { ...m, done: !m.done };
      }
      return m;
    });
    setMissions(updated);
    const newXp = user.xp + xpDelta;
    setUser({ ...user, xp: newXp });
    // Hiện toast khi hoàn thành (không khi bỏ tick)
    if (completing) {
      showToast(`⚡ +${missionXp} XP kiếm được!`, "bg-indigo-500");
    }
    if (authUserId) {
      await supabase.from("profiles").update({ xp: newXp }).eq("id", authUserId);
    }
  };

  const saveJournal = async () => {
    if (!journal.trim()) return;
    if (authUserId) {
      await supabase.from("journals").upsert({
        user_id: authUserId,
        content: journal,
        mood: mood ?? null,
        date: new Date().toISOString().split("T")[0],
      }, { onConflict: "user_id,date" });
    }
    setJournalSaved(true);
    showToast("📓 Nhật ký đã lưu!", "bg-purple-500");
    setTimeout(() => setJournalSaved(false), 2000);
  };

  const addEarnings = async (amt: number) => {
    const newEarnings = user.earnings + amt;
    setUser({ ...user, earnings: newEarnings });
    showToast(`💰 +${amt}$ đã ghi nhận!`, "bg-green-600");
    if (authUserId) {
      await supabase.from("profiles").update({ earnings: newEarnings }).eq("id", authUserId);
    }
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const disciplineScore = Math.round((completedMissions / missions.length) * 100);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 md:pt-20 pb-24 md:pb-10 px-4">
      {/* Toast Notifications */}
      <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`${t.color} text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg animate-bounce`}
            style={{ animation: "slideIn 0.3s ease-out" }}
          >
            {t.text}
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-slate-500 text-sm">Ngày {user.streak + 1} trong hành trình của bạn</p>
            <h1 className="text-3xl font-black text-white">
              Làm tốt lắm, <span className="gradient-text">{user.name}</span> ⚡
            </h1>
            <p className="text-slate-400 text-sm mt-1">{user.identity} · {user.path}</p>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-slate-400 text-xs mb-1">Điểm Kỷ Luật</div>
            <div className={`text-3xl font-black ${disciplineScore >= 80 ? "text-green-400" : disciplineScore >= 50 ? "text-yellow-400" : "text-red-400"}`}>
              {disciplineScore}%
            </div>
          </div>
        </div>

        {/* Thẻ thống kê */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="glass rounded-xl p-4 text-center border border-orange-500/20">
            <Flame size={20} className="text-orange-400 mx-auto mb-1 streak-fire" />
            <div className="text-3xl font-black text-orange-400">{user.streak}</div>
            <div className="text-slate-400 text-xs">Ngày Liên Tiếp</div>
          </div>
          <div className="glass rounded-xl p-4 text-center border border-indigo-500/20">
            <Zap size={20} className="text-indigo-400 mx-auto mb-1" />
            <div className="text-3xl font-black text-indigo-400">{user.xp.toLocaleString()}</div>
            <div className="text-slate-400 text-xs">Tổng XP</div>
          </div>
          <div className="glass rounded-xl p-4 text-center border border-green-500/20">
            <DollarSign size={20} className="text-green-400 mx-auto mb-1" />
            <div className="text-3xl font-black text-green-400">{user.earnings}$</div>
            <div className="text-slate-400 text-xs">Đã Kiếm</div>
          </div>
          <div className="glass rounded-xl p-4 text-center border border-purple-500/20">
            <Trophy size={20} className="text-purple-400 mx-auto mb-1" />
            <div className="text-3xl font-black text-purple-400">Lv.{user.level}</div>
            <div className="text-slate-400 text-xs">{user.identity}</div>
          </div>
        </div>

        {/* Thanh XP */}
        <div className="glass rounded-xl p-4 mb-6 border border-indigo-500/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-300 text-sm font-medium">Cấp {user.level} → {user.level + 1}</span>
            <span className="text-indigo-400 text-sm font-bold">{user.xp} / {xpToNext} XP</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-1000 relative overflow-hidden"
              style={{ width: `${Math.min((user.xp / xpToNext) * 100, 100)}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Nhiệm vụ hôm nay */}
          <div className="md:col-span-2 space-y-4">
            <div className="glass rounded-2xl p-5 border border-white/5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold text-lg flex items-center gap-2">
                  <CheckCircle size={18} className="text-indigo-400" />
                  Nhiệm Vụ Hôm Nay
                </h2>
                <span className="text-slate-400 text-sm">{completedMissions}/{missions.length} · +{xpEarned} XP</span>
              </div>
              <div className="space-y-2">
                {missions.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => toggleMission(m.id)}
                    className={`w-full text-left flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                      m.done ? "bg-green-500/10 border border-green-500/20" : "bg-white/3 border border-white/5 hover:bg-white/6"
                    }`}
                  >
                    {m.done ? (
                      <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
                    ) : (
                      <Circle size={18} className="text-slate-600 flex-shrink-0" />
                    )}
                    <span className={`flex-1 text-sm ${m.done ? "line-through text-slate-500" : "text-slate-200"}`}>
                      {m.task}
                    </span>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-slate-500">{m.time}</span>
                      <span className="text-indigo-400 font-bold">+{m.xp} XP</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Lịch Streak */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Flame size={18} className="text-orange-400" />
                Lịch Streak
              </h2>
              <div className="grid grid-cols-7 gap-1.5 mb-3">
                {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d, i) => (
                  <div key={i} className="text-center text-slate-500 text-xs">{d}</div>
                ))}
                {monthlyStreak.map((done, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded-md flex items-center justify-center text-xs font-bold transition-all ${
                      done
                        ? "bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-sm shadow-orange-500/30"
                        : i === monthlyStreak.filter(Boolean).length
                        ? "border-2 border-indigo-500 text-indigo-400 bg-indigo-500/10"
                        : "bg-white/4 text-slate-600"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-xs text-center">
                🔥 {user.streak} ngày liên tiếp · Bạn kiên trì hơn 82% người mới
              </p>
            </div>

            {/* Nhật ký */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <h2 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                <MessageSquare size={18} className="text-purple-400" />
                Nhật Ký Hằng Ngày
              </h2>
              <div className="flex gap-3 mb-3">
                <p className="text-slate-400 text-sm">Tâm trạng hôm nay:</p>
                <div className="flex gap-2">
                  {["😤", "😐", "🙂", "😊", "🔥"].map((emoji, i) => (
                    <button
                      key={i}
                      onClick={() => setMood(i)}
                      className={`text-lg transition-all ${mood === i ? "scale-125 opacity-100" : "opacity-50 hover:opacity-80"}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                value={journal}
                onChange={(e) => setJournal(e.target.value)}
                placeholder="Hôm nay bạn đã làm gì? Điều gì thách thức bạn? Kế hoạch cho ngày mai là gì?"
                className="w-full bg-white/3 border border-white/8 rounded-xl p-3 text-slate-300 text-sm placeholder-slate-600 resize-none focus:outline-none focus:border-indigo-500/50 transition-colors mb-2"
                rows={3}
              />
              <button
                onClick={saveJournal}
                disabled={!journal.trim()}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all disabled:opacity-40 ${
                  journalSaved
                    ? "bg-green-500/20 border-green-500/30 text-green-400"
                    : "bg-purple-500/10 border-purple-500/20 text-purple-400 hover:bg-purple-500/20"
                }`}
              >
                <Save size={12} />
                {journalSaved ? "Đã lưu!" : "Lưu nhật ký"}
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Bộ đếm thời gian */}
            <div className="glass rounded-2xl p-5 border border-white/5 text-center">
              <h2 className="text-white font-bold mb-3 flex items-center justify-center gap-2">
                <Timer size={16} className="text-indigo-400" />
                Đồng Hồ Tập Trung
              </h2>
              <div className="text-5xl font-black text-white mb-4 font-mono">
                {formatTime(timerSecs)}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setTimerActive(!timerActive)}
                  className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                    timerActive
                      ? "bg-red-500/20 text-red-400 border border-red-500/30"
                      : "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-500/30"
                  }`}
                >
                  {timerActive ? "Dừng" : "Bắt Đầu"}
                </button>
                <button
                  onClick={() => { setTimerActive(false); setTimerSecs(25 * 60); }}
                  className="px-3 py-2.5 rounded-lg bg-white/5 text-slate-400 hover:text-white text-sm border border-white/8 transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* AI Mentor — lock cho đến khi hoàn thành 1 nhiệm vụ */}
            <div className={`glass rounded-2xl p-5 border transition-all ${featuresUnlocked ? "border-indigo-500/20 bg-indigo-500/5" : "border-white/5 opacity-60"}`}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm">
                  🤖
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-semibold">AI Mentor</p>
                  <p className="text-slate-500 text-xs">{featuresUnlocked ? "Dành riêng cho bạn" : "Hoàn thành 1 nhiệm vụ để mở khóa"}</p>
                </div>
                {!featuresUnlocked && <Lock size={14} className="text-slate-600" />}
              </div>
              {featuresUnlocked ? (
                <>
                  <p className="text-slate-300 text-sm leading-relaxed italic">&ldquo;{aiMsg}&rdquo;</p>
                  <button
                    onClick={() => setView("mentor")}
                    className="mt-3 w-full text-indigo-400 text-xs border border-indigo-500/20 rounded-lg py-2 hover:bg-indigo-500/10 transition-colors"
                  >
                    Chat với AI Mentor →
                  </button>
                </>
              ) : (
                <p className="text-slate-600 text-xs">Tick xong 1 nhiệm vụ bên trái để AI Mentor nói chuyện với bạn.</p>
              )}
            </div>

            {/* Cộng đồng — lock */}
            <div className={`glass rounded-2xl p-5 border transition-all ${featuresUnlocked ? "border-white/5" : "border-white/5 opacity-60"}`}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-white font-bold flex items-center gap-2">
                  <TrendingUp size={16} className="text-green-400" />
                  Cộng Đồng
                </h2>
                {!featuresUnlocked && <Lock size={14} className="text-slate-600" />}
              </div>
              {featuresUnlocked ? (
                <button
                  onClick={() => setView("social")}
                  className="w-full text-green-400 text-xs border border-green-500/20 rounded-lg py-2 hover:bg-green-500/10 transition-colors"
                >
                  Xem bảng tin cộng đồng →
                </button>
              ) : (
                <p className="text-slate-600 text-xs">Hoàn thành 1 nhiệm vụ hôm nay để xem cộng đồng.</p>
              )}
            </div>

            {/* Chiến thắng gần đây */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <h2 className="text-white font-bold mb-3 flex items-center gap-2">
                <TrendingUp size={16} className="text-green-400" />
                Chiến Thắng Gần Đây
              </h2>
              <div className="space-y-3">
                {recentWins.map((w, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">
                      {w.user[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-200 text-xs leading-snug">{w.win}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{w.user} · {w.time}</p>
                    </div>
                    <span className="text-indigo-400 text-xs font-bold flex-shrink-0">+{w.xp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ghi thu nhập */}
            <div className="glass rounded-2xl p-5 border border-green-500/15">
              <h2 className="text-white font-bold mb-3 flex items-center gap-2">
                <DollarSign size={16} className="text-green-400" />
                Ghi Thu Nhập
              </h2>
              <div className="text-3xl font-black text-green-400 mb-3">{user.earnings}$</div>
              <div className="flex gap-2">
                {[5, 10, 25, 50].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => addEarnings(amt)}
                    className="flex-1 flex items-center justify-center gap-1 bg-green-500/10 border border-green-500/20 text-green-400 text-xs py-2 rounded-lg hover:bg-green-500/20 transition-colors"
                  >
                    <Plus size={10} />+{amt}$
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
