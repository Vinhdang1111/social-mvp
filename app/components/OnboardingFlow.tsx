"use client";
import { useState } from "react";
import { UserProfile } from "../page";
import { ArrowRight, Check } from "lucide-react";

interface Props {
  onComplete: (profile: Partial<UserProfile>) => void;
}

const paths = [
  { id: "affiliate", label: "Tiếp Thị Liên Kết", icon: "🔗", desc: "Quảng bá sản phẩm, nhận hoa hồng" },
  { id: "youtube", label: "YouTube", icon: "🎥", desc: "Xây kênh, kiếm tiền từ nội dung" },
  { id: "trading", label: "Trading", icon: "📈", desc: "Cổ phiếu, forex, crypto" },
  { id: "ai", label: "Kinh Doanh AI", icon: "🤖", desc: "Xây dựng với công cụ AI & tự động hóa" },
  { id: "freelancing", label: "Freelancing", icon: "💼", desc: "Bán kỹ năng và dịch vụ online" },
  { id: "tiktok", label: "TikTok Content", icon: "🎵", desc: "Nội dung short-form viral" },
  { id: "dropshipping", label: "Dropshipping", icon: "📦", desc: "Bán hàng online không cần kho" },
  { id: "unsure", label: "Chưa Biết", icon: "🔮", desc: "Để AI gợi ý con đường phù hợp" },
];

const identityMap: Record<string, string> = {
  affiliate: "Affiliate Builder",
  youtube: "Creator Tăng Trưởng",
  trading: "Trader Kỷ Luật",
  ai: "AI Hustler",
  freelancing: "Growth Operator",
  tiktok: "Creator Thầm Lặng",
  dropshipping: "Commerce Builder",
  unsure: "Digital Operator",
};

const experience = [
  { id: "beginner", label: "Hoàn Toàn Mới", icon: "🌱", desc: "Chưa từng kiếm tiền online" },
  { id: "some", label: "Đã Thử Qua", icon: "🌿", desc: "Đã thử vài thứ nhưng chưa có kết quả" },
  { id: "intermediate", label: "Trung Cấp", icon: "🌳", desc: "Đã kiếm được ít, muốn nhân rộng" },
  { id: "advanced", label: "Nâng Cao", icon: "🚀", desc: "Thu nhập ổn định, muốn tối ưu hóa" },
];

const timeOptions = [
  { id: "1-2", label: "1–2 giờ/ngày", icon: "⏰" },
  { id: "2-4", label: "2–4 giờ/ngày", icon: "⏳" },
  { id: "4+", label: "4+ giờ/ngày", icon: "🔥" },
];

const steps = ["path", "experience", "time", "result"];

export default function OnboardingFlow({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [selectedPath, setSelectedPath] = useState("");
  const [selectedExp, setSelectedExp] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const progress = ((step + 1) / steps.length) * 100;

  const getRecommendation = () => {
    if (selectedPath === "unsure" && selectedExp === "beginner") return "affiliate";
    if (selectedPath === "unsure") return "ai";
    return selectedPath;
  };

  const handleComplete = () => {
    const path = getRecommendation();
    const pathLabel = paths.find((p) => p.id === path)?.label || "Tiếp Thị Liên Kết";
    onComplete({
      path: pathLabel,
      identity: identityMap[path] || "Digital Builder",
      xp: 0,
      streak: 0,
      level: 1,
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4 py-12">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="flex-1 bg-white/5 rounded-full h-1.5">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-slate-500 text-sm">{step + 1}/{steps.length}</span>
        </div>

        {/* Bước 1: Chọn con đường */}
        {step === 0 && (
          <div>
            <div className="text-center mb-10">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-3xl font-black text-white mb-2">Bạn muốn xây dựng gì?</h2>
              <p className="text-slate-400">Chọn con đường của bạn. Bạn có thể thay đổi sau.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {paths.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPath(p.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                    selectedPath === p.id
                      ? "border-indigo-500/60 bg-indigo-500/15 shadow-lg shadow-indigo-500/10"
                      : "border-white/8 bg-white/3 hover:bg-white/6 hover:border-white/15"
                  }`}
                >
                  <div className="text-2xl mb-2">{p.icon}</div>
                  <div className="text-white font-semibold text-sm">{p.label}</div>
                  <div className="text-slate-500 text-xs mt-0.5">{p.desc}</div>
                  {selectedPath === p.id && (
                    <div className="mt-2 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center ml-auto">
                      <Check size={10} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => selectedPath && setStep(1)}
              disabled={!selectedPath}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all hover:scale-[1.02]"
            >
              Tiếp Tục <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Bước 2: Kinh nghiệm */}
        {step === 1 && (
          <div>
            <div className="text-center mb-10">
              <div className="text-4xl mb-4">📊</div>
              <h2 className="text-3xl font-black text-white mb-2">Trình độ của bạn hiện tại?</h2>
              <p className="text-slate-400">Hãy trung thực — điều này giúp chúng tôi tạo lộ trình phù hợp.</p>
            </div>
            <div className="flex flex-col gap-3">
              {experience.map((e) => (
                <button
                  key={e.id}
                  onClick={() => setSelectedExp(e.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-4 ${
                    selectedExp === e.id
                      ? "border-indigo-500/60 bg-indigo-500/15"
                      : "border-white/8 bg-white/3 hover:bg-white/6"
                  }`}
                >
                  <span className="text-2xl">{e.icon}</span>
                  <div>
                    <div className="text-white font-semibold">{e.label}</div>
                    <div className="text-slate-400 text-sm">{e.desc}</div>
                  </div>
                  {selectedExp === e.id && (
                    <div className="ml-auto w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(0)} className="flex-1 py-4 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors">
                Quay Lại
              </button>
              <button
                onClick={() => selectedExp && setStep(2)}
                disabled={!selectedExp}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
              >
                Tiếp Tục <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Bước 3: Thời gian */}
        {step === 2 && (
          <div>
            <div className="text-center mb-10">
              <div className="text-4xl mb-4">⏱️</div>
              <h2 className="text-3xl font-black text-white mb-2">Bạn có thể dành bao nhiêu thời gian?</h2>
              <p className="text-slate-400">Kiên trì mỗi ngày quan trọng hơn chạy nước rút thỉnh thoảng.</p>
            </div>
            <div className="flex flex-col gap-3">
              {timeOptions.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTime(t.id)}
                  className={`text-left p-5 rounded-xl border transition-all duration-200 flex items-center gap-4 ${
                    selectedTime === t.id
                      ? "border-indigo-500/60 bg-indigo-500/15"
                      : "border-white/8 bg-white/3 hover:bg-white/6"
                  }`}
                >
                  <span className="text-3xl">{t.icon}</span>
                  <span className="text-white font-semibold text-lg">{t.label}</span>
                  {selectedTime === t.id && (
                    <div className="ml-auto w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(1)} className="flex-1 py-4 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors">
                Quay Lại
              </button>
              <button
                onClick={() => selectedTime && setStep(3)}
                disabled={!selectedTime}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 disabled:opacity-40 text-white font-bold py-4 rounded-xl"
              >
                Xem Con Đường Của Tôi <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Bước 4: Kết quả */}
        {step === 3 && (
          <div className="text-center">
            <div className="text-5xl mb-6">🤖</div>
            <div className="text-indigo-400 text-sm font-medium mb-2 tracking-wider uppercase">Gợi Ý Từ AI</div>
            <h2 className="text-3xl font-black text-white mb-4">
              Con Đường Của Bạn Đã Được Chọn
            </h2>

            <div className="glass rounded-2xl p-8 mb-6 border border-indigo-500/20">
              <div className="text-6xl mb-4">
                {paths.find((p) => p.id === getRecommendation())?.icon}
              </div>
              <div className="text-2xl font-black text-white mb-1">
                {paths.find((p) => p.id === getRecommendation())?.label}
              </div>
              <div className="text-indigo-400 font-semibold mb-4">
                Danh Tính: {identityMap[getRecommendation()]}
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Dựa trên hồ sơ của bạn, con đường này cho bạn cơ hội tốt nhất để tạo thu nhập trong 30 ngày tới.
                Lộ trình AI của bạn đã sẵn sàng. Bạn có khả năng hơn bạn nghĩ.
              </p>
            </div>

            <div className="glass rounded-xl p-4 mb-6 border border-green-500/20 text-left">
              <div className="text-green-400 text-sm font-semibold mb-2">Những gì sẽ xảy ra tiếp theo:</div>
              {[
                "Lộ trình nhiệm vụ 30 ngày được tạo",
                "Nhiệm vụ hằng ngày giao mỗi sáng",
                "AI mentor hỗ trợ 24/7",
                "Theo dõi streak bắt đầu hôm nay",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-slate-300 text-sm py-1">
                  <Check size={14} className="text-green-400 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            <button
              onClick={handleComplete}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-black text-xl py-5 rounded-xl transition-all hover:scale-[1.02] shadow-xl shadow-indigo-500/30"
            >
              🚀 Bắt Đầu Ngày 1
            </button>
            <p className="text-slate-500 text-sm mt-3">Streak của bạn bắt đầu ngay bây giờ. Đừng để đứt chuỗi.</p>
          </div>
        )}
      </div>
    </div>
  );
}
