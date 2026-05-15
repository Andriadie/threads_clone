import { Avatar } from "@/components/ui/Icons";
import { mockCurrentUser } from "@/lib/mock-data";

interface AddThreadRowProps {
  onAddThread: () => void;
}

export function AddThreadRow({ onAddThread }: AddThreadRowProps) {
  return (
    <div className="flex gap-3 pb-4 mt-1">
      <div className="flex flex-col items-center flex-shrink-0">
        <Avatar
          src={mockCurrentUser.avatarUrl}
          size="xs"
          className="opacity-50"
        />
      </div>
      <button
        onClick={onAddThread}
        className="flex-1 text-left text-[15px] text-[#6b6b6b] hover:text-[#9b9b9b] transition-colors py-0.5"
      >
        Tambahkan ke utas
      </button>
    </div>
  );
}
