"use client";
import { useState, useEffect } from "react";
import { UserProfile } from "../page";
import { Heart, MessageCircle, Share2, Trophy, Flame, TrendingUp, Plus, Loader2 } from "lucide-react";
import { supabase } from "../../lib/supabase";

interface Props {
  user: UserProfile;
  authUserId?: string;
}

const initialPosts = [
  {
    id: 1,
    user: "Minh Tuấn",
    avatar: "M",
    identity: "Affiliate Builder",
    streak: 47,
    time: "2 giờ trước",
    content: "Hoa hồng affiliate đầu tiên về rồi. 280.000đ. Cảm giác như 28 triệu vậy. Ngày 47 và tôi suýt bỏ cuộc hôm ngày 15. Đừng dừng lại.",
    likes: 84,
    comments: 23,
    liked: false,
    type: "win",
    xp: 200,
  },
  {
    id: 2,
    user: "Thu Hà",
    avatar: "T",
    identity: "AI Hustler",
    streak: 23,
    time: "4 giờ trước",
    content: "Đã đăng TikTok thứ 23 rồi. Lượt xem: 34. Vẫn tiếp tục show up. BuildOS giữ tôi có trách nhiệm kể cả khi không ai nhìn.",
    likes: 61,
    comments: 15,
    liked: false,
    type: "progress",
    xp: 50,
  },
  {
    id: 3,
    user: "Quang Đạt",
    avatar: "Q",
    identity: "Trader Kỷ Luật",
    streak: 61,
    time: "6 giờ trước",
    content: "Hôm nay mất động lực. Mở app rồi vẫn làm 1 nhiệm vụ. Chỉ vậy thôi. Ngày mai sẽ làm 2.",
    likes: 143,
    comments: 47,
    liked: false,
    type: "struggle",
    xp: 30,
  },
  {
    id: 4,
    user: "Lan Anh",
    avatar: "L",
    identity: "Creator Tăng Trưởng",
    streak: 18,
    time: "8 giờ trước",
    content: "Kênh YouTube đạt 100 subscriber! Mất 18 ngày. Bắt đầu từ con số 0. Lộ trình AI thật sự rất hiệu quả.",
    likes: 209,
    comments: 64,
    liked: false,
    type: "win",
    xp: 300,
  },
  {
    id: 5,
    user: "Đức Nam",
    avatar: "Đ",
    identity: "Commerce Builder",
    streak: 9,
    time: "12 giờ trước",
    content: "Có đơn hàng Shopify đầu tiên! 850.000đ. Bằng chứng là hệ thống này hoạt động nếu bạn không bỏ cuộc. Ngày 9.",
    likes: 98,
    comments: 31,
    liked: false,
    type: "win",
    xp: 150,
  },
];

const typeStyles: Record<string, { label: string; color: string; icon: string }> = {
  win: { label: "Chiến Thắng", color: "text-green-400 border-green-500/30 bg-green-500/10", icon: "🏆" },
  progress: { label: "Tiến Độ", color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10", icon: "📈" },
  struggle: { label: "Thật Lòng", color: "text-orange-400 border-orange-500/30 bg-orange-500/10", icon: "💪" },
};

export default function SocialFeed({ user, authUserId }: Props) {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState("");
  const [postType, setPostType] = useState("progress");
  const [showCompose, setShowCompose] = useState(false);
  const [posting, setPosting] = useState(false);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  // Load real posts from Supabase (fallback to mock nếu chưa có data)
  useEffect(() => {
    const loadPosts = async () => {
      const { data } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);
      if (data && data.length > 0) {
        setPosts(data.map((p) => ({
          id: p.id,
          user: p.author_name,
          avatar: p.author_name[0],
          identity: p.author_identity,
          streak: p.author_streak,
          time: new Date(p.created_at).toLocaleDateString("vi-VN"),
          content: p.content,
          likes: p.likes,
          comments: 0,
          liked: likedIds.has(p.id),
          type: p.type,
          xp: 30,
        })));
      }
    };
    loadPosts();
  }, []);

  const handleLike = async (id: number) => {
    const isLiked = likedIds.has(id);
    const newLikedIds = new Set(likedIds);
    if (isLiked) newLikedIds.delete(id); else newLikedIds.add(id);
    setLikedIds(newLikedIds);
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !isLiked, likes: isLiked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
    // Sync với Supabase nếu đã đăng nhập
    if (authUserId) {
      const delta = isLiked ? -1 : 1;
      await supabase.from("posts").update({ likes: posts.find(p => p.id === id)!.likes + delta }).eq("id", id);
    }
  };

  const handlePost = async () => {
    if (!newPost.trim()) return;
    setPosting(true);
    const postData = {
      user: user.name,
      avatar: user.name[0],
      identity: user.identity,
      streak: user.streak,
      time: "Vừa xong",
      content: newPost,
      likes: 0,
      comments: 0,
      liked: false,
      type: postType,
      xp: 30,
    };

    // Lưu Supabase nếu đã đăng nhập
    if (authUserId) {
      const { data } = await supabase.from("posts").insert({
        user_id: authUserId,
        content: newPost,
        type: postType,
        author_name: user.name,
        author_identity: user.identity,
        author_streak: user.streak,
      }).select().single();
      if (data) setPosts([{ ...postData, id: data.id }, ...posts]);
    } else {
      setPosts([{ ...postData, id: Date.now() }, ...posts]);
    }
    setNewPost("");
    setShowCompose(false);
    setPosting(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-16 md:pt-20 pb-24 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-white">Cộng Đồng</h1>
            <p className="text-slate-400 text-sm">Bạn không đơn độc trong hành trình này.</p>
          </div>
          <button
            onClick={() => setShowCompose(!showCompose)}
            className="flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/30 text-sm px-4 py-2 rounded-xl transition-all"
          >
            <Plus size={16} />
            Chia Sẻ
          </button>
        </div>

        {/* Viết bài */}
        {showCompose && (
          <div className="glass rounded-2xl p-5 border border-indigo-500/20 mb-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold">
                {user.name[0]}
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{user.name}</p>
                <p className="text-slate-500 text-xs">{user.identity} · 🔥 {user.streak} ngày</p>
              </div>
            </div>
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Chia sẻ chiến thắng, tiến độ hoặc nói thật với cộng đồng..."
              className="w-full bg-white/3 border border-white/8 rounded-xl p-3 text-slate-200 text-sm placeholder-slate-600 resize-none focus:outline-none focus:border-indigo-500/50 transition-colors mb-3"
              rows={3}
            />
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                {Object.entries(typeStyles).map(([type, style]) => (
                  <button
                    key={type}
                    onClick={() => setPostType(type)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                      postType === type ? style.color : "text-slate-500 border-white/8 hover:border-white/20"
                    }`}
                  >
                    {style.icon} {style.label}
                  </button>
                ))}
              </div>
              <button
                onClick={handlePost}
                disabled={!newPost.trim() || posting}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 disabled:opacity-40 text-white text-sm px-5 py-2 rounded-lg font-semibold transition-all hover:scale-105 flex items-center gap-1.5"
              >
                {posting && <Loader2 size={13} className="animate-spin" />}
                Đăng
              </button>
            </div>
          </div>
        )}

        {/* Feed bài đăng */}
        <div className="space-y-4">
          {posts.map((post) => {
            const type = typeStyles[post.type] || typeStyles.progress;
            return (
              <div key={post.id} className="glass glass-hover rounded-2xl p-5 border border-white/5 transition-all">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {post.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-white font-semibold text-sm">{post.user}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${type.color}`}>
                        {type.icon} {type.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-slate-500 text-xs">{post.identity}</span>
                      <span className="text-orange-400 text-xs">🔥 {post.streak} ngày</span>
                      <span className="text-slate-600 text-xs">{post.time}</span>
                    </div>
                  </div>
                  <span className="text-indigo-400 text-xs font-bold flex-shrink-0">+{post.xp} XP</span>
                </div>

                <p className="text-slate-200 text-sm leading-relaxed mb-4">{post.content}</p>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                      post.liked ? "text-pink-400" : "text-slate-500 hover:text-pink-400"
                    }`}
                  >
                    <Heart size={15} className={post.liked ? "fill-pink-400" : ""} />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-400 transition-colors">
                    <MessageCircle size={15} />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-purple-400 transition-colors ml-auto">
                    <Share2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bảng xếp hạng */}
        <div className="glass rounded-2xl p-5 border border-yellow-500/20 mt-6">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <Trophy size={16} className="text-yellow-400" />
            Top Builder Tuần Này
          </h3>
          {[
            { rank: 1, name: "Quang Đạt", streak: 61, xp: 8420, identity: "Trader Kỷ Luật" },
            { rank: 2, name: "Lan Anh", streak: 47, xp: 7210, identity: "Creator Tăng Trưởng" },
            { rank: 3, name: "Minh Tuấn", streak: 47, xp: 6890, identity: "Affiliate Builder" },
          ].map((l) => (
            <div key={l.rank} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
              <span className={`w-6 text-center font-black text-sm ${l.rank === 1 ? "text-yellow-400" : l.rank === 2 ? "text-slate-300" : "text-orange-400"}`}>
                #{l.rank}
              </span>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{l.name}</p>
                <p className="text-slate-500 text-xs">{l.identity}</p>
              </div>
              <div className="text-right">
                <p className="text-indigo-400 text-sm font-bold">{l.xp.toLocaleString()} XP</p>
                <p className="text-orange-400 text-xs">🔥 {l.streak} ngày</p>
              </div>
            </div>
          ))}
          <div className="mt-3 pt-2 border-t border-white/5 flex items-center gap-3">
            <TrendingUp size={14} className="text-slate-500" />
            <span className="text-slate-500 text-xs">Bạn đang trong top 18% builder đang hoạt động</span>
          </div>
        </div>
      </div>
    </div>
  );
}
