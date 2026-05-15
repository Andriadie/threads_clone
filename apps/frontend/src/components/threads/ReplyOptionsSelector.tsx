import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { REPLY_OPTIONS } from "@threads-clone/shared";
import type { ThreadVisibility } from "@threads-clone/shared";

interface ReplyOptionsSelectorProps {
  value: ThreadVisibility;
  onChange: (v: ThreadVisibility) => void;
}

export function ReplyOptionsSelector({ value, onChange }: ReplyOptionsSelectorProps) {
  const [open, setOpen] = useState(false);
  const selected = REPLY_OPTIONS.find((o) => o.value === value) ?? REPLY_OPTIONS[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1 text-[13px] text-[#6b6b6b] hover:text-white transition-colors py-1"
      >
        {selected.label}
        <ChevronDown
          size={14}
          className={cn("transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute bottom-full left-0 mb-2 w-64 bg-[#242424] border border-[#3a3a3a] rounded-2xl shadow-2xl z-50 overflow-hidden animate-scale-in">
            <div className="p-3 border-b border-[#3a3a3a]">
              <p className="text-[13px] font-semibold text-white text-center">
                Opsi balasan
              </p>
            </div>

            <div className="p-2">
              {REPLY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-3 rounded-xl transition-colors text-left",
                    "hover:bg-white/8"
                  )}
                >
                  <div>
                    <p className="text-[14px] font-medium text-white">
                      {opt.label}
                    </p>
                    <p className="text-[12px] text-[#6b6b6b] mt-0.5">
                      {opt.description}
                    </p>
                  </div>
                  {value === opt.value && (
                    <Check size={16} className="text-white flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
