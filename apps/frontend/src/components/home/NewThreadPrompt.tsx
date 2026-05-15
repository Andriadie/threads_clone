import { Avatar } from "@/components/ui/Icons";
import { mockCurrentUser } from "@/lib/mock-data";

interface NewThreadPromptProps {
  onNewThread: () => void;
}

export function NewThreadPrompt({ onNewThread }: NewThreadPromptProps) {
  return (
    <div
      onClick={onNewThread}
      className="flex items-center gap-3 px-4 py-3 border-b border-[#2d2d2d] cursor-pointer hover:bg-white/[0.02] transition-colors"
    >
      <Avatar src={mockCurrentUser.avatarUrl} size="md" />
      <span className="flex-1 text-[15px] text-[#6b6b6b]">Apa yang baru?</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNewThread();
        }}
        className="px-4 py-1.5 border border-[#3a3a3a] rounded-full text-[14px] text-[#6b6b6b] hover:text-white hover:border-[#6b6b6b] transition-colors"
      >
        Kirim
      </button>
    </div>
  );
}
