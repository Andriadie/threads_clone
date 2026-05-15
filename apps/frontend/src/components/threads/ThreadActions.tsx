import { Heart, MessageCircle, Repeat2, Send } from "lucide-react";
import { cn, formatCount } from "@/lib/utils";

interface ThreadActionsProps {
  liked: boolean;
  likeCount: number;
  repliesCount: number;
  repostsCount: number;
  onToggleLike: (e: React.MouseEvent) => void;
}

export function ThreadActions({
  liked,
  likeCount,
  repliesCount,
  repostsCount,
  onToggleLike,
}: ThreadActionsProps) {
  return (
    <div className="flex items-center gap-4 -ml-1.5">
      <button onClick={onToggleLike} className="flex items-center gap-1.5 group">
        <span
          className={cn(
            "w-8 h-8 flex items-center justify-center rounded-full transition-colors",
            liked
              ? "text-red-500"
              : "text-[#6b6b6b] group-hover:text-white group-hover:bg-white/8"
          )}
        >
          <Heart
            size={18}
            strokeWidth={1.8}
            fill={liked ? "currentColor" : "none"}
          />
        </span>
        {likeCount > 0 && (
          <span
            className={cn(
              "text-[13px]",
              liked ? "text-red-500" : "text-[#6b6b6b]"
            )}
          >
            {formatCount(likeCount)}
          </span>
        )}
      </button>

      <button className="flex items-center gap-1.5 group">
        <span className="w-8 h-8 flex items-center justify-center rounded-full text-[#6b6b6b] group-hover:text-white group-hover:bg-white/8 transition-colors">
          <MessageCircle size={18} strokeWidth={1.8} />
        </span>
        {repliesCount > 0 && (
          <span className="text-[13px] text-[#6b6b6b]">
            {formatCount(repliesCount)}
          </span>
        )}
      </button>

      <button className="flex items-center gap-1.5 group">
        <span className="w-8 h-8 flex items-center justify-center rounded-full text-[#6b6b6b] group-hover:text-white group-hover:bg-white/8 transition-colors">
          <Repeat2 size={18} strokeWidth={1.8} />
        </span>
        {repostsCount > 0 && (
          <span className="text-[13px] text-[#6b6b6b]">
            {formatCount(repostsCount)}
          </span>
        )}
      </button>

      <button className="flex items-center gap-1.5 group">
        <span className="w-8 h-8 flex items-center justify-center rounded-full text-[#6b6b6b] group-hover:text-white group-hover:bg-white/8 transition-colors">
          <Send size={18} strokeWidth={1.8} />
        </span>
      </button>
    </div>
  );
}
