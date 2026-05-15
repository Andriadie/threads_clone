import { AlignJustify, MoreHorizontal } from "lucide-react";

interface ModalHeaderProps {
  onClose: () => void;
}

export function ModalHeader({ onClose }: ModalHeaderProps) {
  return (
    <>
      <div className="flex items-center justify-between px-5 pt-4 pb-3 flex-shrink-0">
        <button
          onClick={onClose}
          className="text-[15px] text-white hover:text-white/70 transition-colors"
        >
          Batal
        </button>

        <h2 className="text-[15px] font-semibold text-white">Utas baru</h2>

        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center text-[#6b6b6b] hover:text-white transition-colors rounded-lg hover:bg-white/8">
            <AlignJustify size={18} strokeWidth={1.8} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[#6b6b6b] hover:text-white transition-colors rounded-lg hover:bg-white/8">
            <MoreHorizontal size={18} strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <div className="border-t border-[#2d2d2d]" />
    </>
  );
}
