import { timeAgo } from "@/lib/utils";
import type { User } from "@threads-clone/shared";

interface ThreadHeaderProps {
  author: User;
  createdAt: Date;
}

export function ThreadHeader({ author, createdAt }: ThreadHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-1">
      <div className="flex items-center gap-1.5">
        <span className="text-[14px] font-semibold text-white">
          {author.username}
        </span>
        {author.isVerified && (
          <span className="text-blue-400 text-[12px]">✓</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[13px] text-[#6b6b6b]">
          {timeAgo(createdAt)}
        </span>
        <button className="w-6 h-6 flex items-center justify-center text-[#6b6b6b] hover:text-white">
          ···
        </button>
      </div>
    </div>
  );
}
