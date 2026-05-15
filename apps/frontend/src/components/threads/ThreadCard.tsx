import { useState } from "react";
import { Avatar } from "@/components/ui/Icons";
import { ThreadHeader } from "@/components/threads/ThreadHeader";
import { ThreadActions } from "@/components/threads/ThreadActions";
import type { Thread } from "@threads-clone/shared";

interface ThreadCardProps {
  thread: Thread;
  showConnector?: boolean;
}

export function ThreadCard({ thread, showConnector = false }: ThreadCardProps) {
  const [liked, setLiked] = useState(thread.isLiked ?? false);
  const [likeCount, setLikeCount] = useState(thread.likesCount);

  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked((p) => !p);
    setLikeCount((p) => (liked ? p - 1 : p + 1));
  };

  return (
    <article className="flex gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors cursor-pointer">
      {/* Avatar col */}
      <div className="flex flex-col items-center flex-shrink-0">
        <Avatar src={thread.author.avatarUrl} size="md" />
        {showConnector && (
          <div className="w-[2px] flex-1 mt-2 bg-[#3a3a3a] rounded-full" />
        )}
      </div>

      {/* Content col */}
      <div className="flex-1 min-w-0 pb-1">
        <ThreadHeader author={thread.author} createdAt={thread.createdAt} />

        <p className="text-[14px] text-[#e0e0e0] leading-relaxed whitespace-pre-wrap break-words mb-3">
          {thread.content}
        </p>

        <ThreadActions
          liked={liked}
          likeCount={likeCount}
          repliesCount={thread.repliesCount}
          repostsCount={thread.repostsCount}
          onToggleLike={toggleLike}
        />
      </div>
    </article>
  );
}
