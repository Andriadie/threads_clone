import { TopBar } from "@/components/home/TopBar";
import { NewThreadPrompt } from "@/components/home/NewThreadPrompt";
import { ThreadFeed } from "@/components/home/ThreadFeed";

interface HomePageProps {
  onNewThread: () => void;
}

export function HomePage({ onNewThread }: HomePageProps) {
  return (
    <div className="flex-1">
      <TopBar />
      <NewThreadPrompt onNewThread={onNewThread} />
      <ThreadFeed />
    </div>
  );
}
