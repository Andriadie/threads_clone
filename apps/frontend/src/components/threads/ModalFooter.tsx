import { cn } from "@/lib/utils";

interface ModalFooterProps {
  hasContent: boolean;
  isSubmitting: boolean;
  onPost: () => void;
}

export function ModalFooter({ hasContent, isSubmitting, onPost }: ModalFooterProps) {
  return (
    <div className="border-t border-[#2d2d2d] px-5 py-3 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-1">
        <span className="text-[13px] text-[#6b6b6b]">Opsi balasan</span>
      </div>

      <button
        onClick={onPost}
        disabled={!hasContent || isSubmitting}
        className={cn(
          "px-5 py-1.5 rounded-full text-[15px] font-semibold transition-all duration-200",
          hasContent && !isSubmitting
            ? "bg-white text-black hover:bg-white/90 active:scale-95"
            : "bg-white/10 text-white/30 cursor-not-allowed"
        )}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            Kirim
          </span>
        ) : (
          "Kirim"
        )}
      </button>
    </div>
  );
}
