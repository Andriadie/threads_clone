import { ThreadCard } from "@/components/threads/ThreadCard";
import { mockThreads } from "@/lib/mock-data";

export function ThreadFeed() {
  return (
    <div>
      {mockThreads.map((thread, i) => (
        <div key={thread.id}>
          <ThreadCard
            thread={thread}
            showConnector={
              thread.replyTo !== undefined &&
              i < mockThreads.length - 1 &&
              mockThreads[i + 1]?.replyTo === thread.id
            }
          />
          {/* Divider only between unrelated threads */}
          {!(
            thread.replyTo !== undefined ||
            mockThreads[i + 1]?.replyTo === thread.id
          ) && <div className="border-t border-[#2d2d2d]" />}
        </div>
      ))}
    </div>
  );
}
