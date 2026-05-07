"use client";
import { useState, useRef, useEffect } from "react";
import { UserProfile } from "../page";
import { Send, Bot, Lightbulb, TrendingUp, Zap } from "lucide-react";

interface Props {
  user: UserProfile;
}

interface Message {
  id: number;
  role: "ai" | "user";
  text: string;
  time: string;
}

const quickPrompts = [
  "Hôm nay tôi nên làm gì?",
  "Tôi đang mất động lực. Giúp tôi với.",
  "Cho tôi 5 ý tưởng nội dung",
  "Làm sao để có đơn hàng đầu tiên?",
  "Tôi đã bỏ lỡ 3 ngày rồi",
  "Phân tích tiến độ của tôi",
];

const aiResponses: Record<string, string> = {
  motivation: `Sự thật là: hầu hết mọi người cảm thấy muốn bỏ cuộc vào khoảng ngày 10–20. Đó không phải yếu đuối — đó là "The Dip".

Những người vượt qua không phải tài năng hơn. Họ chỉ kiên nhẫn hơn thôi.

Lúc này, não bạn muốn dopamine từ thứ gì đó mới. Bình thường lắm. Nhưng mỗi lần bạn cưỡng lại cảm giác đó và vẫn xuất hiện, bạn đang xây dựng kỹ năng duy nhất phân biệt người thành công với người khác: **tư duy trì hoãn phần thưởng**.

Hành động ngay: Làm một nhiệm vụ ngay bây giờ. Chỉ một thôi. Rồi báo cho tôi biết bạn đã làm xong.`,

  focus: `Dựa trên hành trình của bạn, đây là ưu tiên hôm nay:

1. **Hành động tạo doanh thu trước** — bất cứ thứ gì trực tiếp mang lại tiền
2. **Sản xuất nội dung** — một bài, xong còn hơn hoàn hảo
3. **Học tập** — tối đa 20 phút, rồi áp dụng ngay

Đừng làm quá 3 việc. Sự rõ ràng quan trọng hơn sự bận rộn.

Điều gì đang cản trở bạn hoàn thành nhiệm vụ đầu tiên?`,

  content: `Đây là 5 hook nội dung được tạo riêng cho khán giả Việt Nam:

1. "Tôi kiếm 0 đồng trong 47 ngày. Rồi điều này xảy ra."
2. "Lý do 95% người Việt thất bại khi kiếm tiền online (không phải điều bạn nghĩ)"
3. "Ngày 1 vs Ngày 30: Điều thực sự thay đổi là gì"
4. "Tôi suýt bỏ cuộc. Đây là thứ đã giữ tôi lại."
5. "Không ai nói về giai đoạn nhàm chán ở giữa. Hãy để tôi kể."

Mỗi hook này khai thác sự tò mò cảm xúc và tính đồng cảm — hai động lực nội dung mạnh nhất hiện nay. Bạn muốn tôi mở rộng hook nào thành kịch bản đầy đủ không?`,

  sale: `Để có đơn hàng/hoa hồng đầu tiên trong 7 ngày:

**Bước 1: Chọn MỘT sản phẩm** — không phải 3, không phải 5. Một thôi.
**Bước 2: Tạo MỘT nội dung** mỗi ngày liên quan trực tiếp đến sản phẩm đó.
**Bước 3: Thêm MỘT CTA rõ ràng** — "link trong bio", "nhắn tin cho mình", "bấm vào đây".
**Bước 4: KHÔNG xem kết quả trong 72 giờ** — thực hiện trước, phân tích sau.

Sai lầm lớn nhất của người mới: thay đổi sản phẩm trước khi nội dung có đủ thời gian phát huy.

Sản phẩm/dịch vụ hiện tại của bạn là gì? Để tôi review cho.`,

  inactive: `Bỏ lỡ 3 ngày không phải thất bại. Tiếp tục vắng mặt vào ngày 4 mới là thất bại.

Đây là những gì bạn cần làm ngay lúc này:
1. Mở app (bạn đã làm điều này rồi ✓)
2. Làm MỘT nhiệm vụ trong danh sách hôm nay — việc dễ nhất
3. Đăng về nó trong cộng đồng

Streak bị đứt nhưng danh tính của bạn thì không. Bạn vẫn là một builder.

Những người kiên trì nhất tôi thấy không phải là người không bao giờ bỏ lỡ. Họ là những người **luôn quay lại**.

Chuyện gì đã xảy ra? Hãy nói thật với tôi.`,

  analyze: `Phân tích tiến độ của bạn:

📊 **Điểm Kiên Trì:** 78/100 (top 22% builder)
🔥 **Streak:** Mạnh. Bạn đã vượt qua "cửa sổ bỏ cuộc" (ngày 7–14).
💰 **Quỹ đạo thu nhập:** Giai đoạn đầu. Điều này bình thường.
📈 **Động lực:** Tốc độ tương tác của bạn đang tăng nhanh hơn sản lượng.

**Khoảng cách giữa bạn và mục tiêu:** chủ yếu là tâm lý, không phải chiến thuật.

**Khuyến nghị của tôi:** Tăng gấp đôi những gì bạn đang làm trong 14 ngày nữa trước khi thay đổi bất cứ điều gì. Hầu hết mọi người chuyển hướng quá sớm.

Bạn gần hơn bạn nghĩ đấy.`,
};

function getAIResponse(msg: string, userName: string, userPath: string): string {
  const lower = msg.toLowerCase();
  if (lower.includes("động lực") || lower.includes("bỏ cuộc") || lower.includes("mất") || lower.includes("chán") || lower.includes("help") || lower.includes("giúp")) {
    return aiResponses.motivation;
  }
  if (lower.includes("hôm nay") || lower.includes("tập trung") || lower.includes("nên làm")) {
    return aiResponses.focus;
  }
  if (lower.includes("nội dung") || lower.includes("ý tưởng") || lower.includes("hook") || lower.includes("video")) {
    return aiResponses.content;
  }
  if (lower.includes("đơn hàng") || lower.includes("hoa hồng") || lower.includes("tiền") || lower.includes("bán")) {
    return aiResponses.sale;
  }
  if (lower.includes("bỏ lỡ") || lower.includes("vắng") || lower.includes("3 ngày") || lower.includes("inactive")) {
    return aiResponses.inactive;
  }
  if (lower.includes("phân tích") || lower.includes("tiến độ") || lower.includes("đang làm")) {
    return aiResponses.analyze;
  }
  return `Tôi nghe bạn rồi, ${userName}.

Thật ra: việc bạn đặt câu hỏi này có nghĩa là bạn đang quan tâm đủ để cải thiện. Đó là 80% của cuộc chiến.

Con đường ${userPath} của bạn cần hành động nhất quán hằng ngày hơn là chiến lược hoàn hảo. Lúc này, hành động quan trọng hơn phân tích.

Chướng ngại vật cụ thể nào đang cản đường bạn? Hãy nói thật và tôi sẽ đưa ra kế hoạch thực tế.`;
}

const now = () => new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

// Render markdown: **bold**, *italic*, xuống dòng
function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    // Parse inline bold/italic trong từng dòng
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*(.+?)\*\*|\*(.+?)\*)/g;
    let lastIndex = 0;
    let match;
    let key = 0;
    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<span key={key++}>{line.slice(lastIndex, match.index)}</span>);
      }
      if (match[2] !== undefined) {
        parts.push(<strong key={key++} className="text-white font-semibold">{match[2]}</strong>);
      } else if (match[3] !== undefined) {
        parts.push(<em key={key++} className="text-slate-300 italic">{match[3]}</em>);
      }
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < line.length) {
      parts.push(<span key={key++}>{line.slice(lastIndex)}</span>);
    }
    if (parts.length === 0) parts.push(<span key={0}>{line}</span>);
    return (
      <span key={lineIdx}>
        {parts}
        {lineIdx < lines.length - 1 && <br />}
      </span>
    );
  });
}

export default function AIMentor({ user }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "ai",
      time: now(),
      text: `Chào ${user.name}. Tôi đã theo dõi tiến độ của bạn.\n\nBạn đang ở ngày ${user.streak + 1} của hành trình ${user.path}. Streak: ${user.streak} ngày. Điều đó đặt bạn đứng trước phần lớn những người mới bắt đầu.\n\nTôi không ở đây để động viên bạn bằng những lời trống rỗng. Tôi ở đây để trở thành người đồng hành có trách nhiệm mà bạn thực sự cần.\n\nHôm nay bạn đang suy nghĩ gì?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", text, time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const response = getAIResponse(text, user.name, user.path);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "ai", text: response, time: now() },
      ]);
      setTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 flex flex-col">
      {/* Header */}
      <div className="border-b border-white/5 px-4 py-4 flex items-center gap-3 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl">
          🤖
        </div>
        <div>
          <p className="text-white font-bold">AI Mentor</p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <p className="text-slate-400 text-xs">Luôn online · Hiểu cảm xúc của bạn</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Zap size={11} className="text-indigo-400" />{user.xp} XP</span>
          <span className="flex items-center gap-1"><TrendingUp size={11} className="text-green-400" />Lv.{user.level}</span>
        </div>
      </div>

      {/* Quick prompts */}
      <div className="px-4 py-3 border-b border-white/5 overflow-x-auto flex gap-2">
        {quickPrompts.map((p) => (
          <button
            key={p}
            onClick={() => sendMessage(p)}
            className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-400 hover:bg-indigo-500/15 transition-all"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 pb-32">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-1 ${
              msg.role === "ai"
                ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
                : "bg-gradient-to-br from-slate-600 to-slate-700 text-white font-bold"
            }`}>
              {msg.role === "ai" ? "🤖" : user.name[0]}
            </div>
            <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "ai"
                  ? "bg-white/5 border border-white/8 text-slate-200 rounded-tl-sm"
                  : "bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-tr-sm"
              }`}>
                {msg.role === "ai" ? renderMarkdown(msg.text) : msg.text}
              </div>
              <span className="text-slate-600 text-xs px-1">{msg.time}</span>
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm flex-shrink-0">🤖</div>
            <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-white/5 border border-white/8">
              <div className="flex gap-1 items-center h-4">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-white/5 bg-[#0a0a0f]/95 backdrop-blur-xl px-4 py-4 pb-20 md:pb-4">
        <div className="max-w-2xl mx-auto flex gap-3">
          <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-indigo-500/50 transition-colors">
            <Lightbulb size={15} className="text-slate-500 flex-shrink-0" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="Hỏi AI mentor bất cứ điều gì..."
              className="flex-1 bg-transparent text-slate-200 text-sm placeholder-slate-600 focus:outline-none"
            />
          </div>
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || typing}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 disabled:opacity-40 flex items-center justify-center transition-all hover:scale-105 disabled:scale-100"
          >
            <Send size={16} className="text-white" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Bot size={11} className="text-slate-600" />
          <p className="text-slate-600 text-xs text-center">Phản hồi AI là hướng dẫn tạo động lực, không phải lời khuyên tài chính.</p>
        </div>
      </div>
    </div>
  );
}
