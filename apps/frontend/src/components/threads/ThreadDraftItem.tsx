import { useRef } from "react";
import {
  Image,
  Smile,
  AlignLeft,
  FileText,
  MapPin,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Icons";
import { MediaPreviewGrid } from "@/components/threads/MediaPreviewGrid";
import { ReplyOptionsSelector } from "@/components/threads/ReplyOptionsSelector";
import type { ThreadDraft } from "@/hooks/useNewThread";
import type { ThreadVisibility } from "@threads-clone/shared";
import { mockCurrentUser } from "@/lib/mock-data";

interface ThreadDraftItemProps {
  draft: ThreadDraft;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  showConnector: boolean;
  textareaRef: (el: HTMLTextAreaElement | null) => void;
  onContentChange: (content: string) => void;
  onAddMedia: (files: FileList) => void;
  onRemoveMedia: (mediaIndex: number) => void;
  onVisibilityChange: (v: ThreadVisibility) => void;
  onRemoveDraft: () => void;
  onAddThread?: () => void;
  placeholder?: string;
}

const toolbarItems = [
  { icon: Image, label: "Gambar", accept: "image/*", isMedia: true },
  { icon: null, label: "GIF", accept: "image/gif", isMedia: false },
  { icon: Smile, label: "Emoji", isMedia: false },
  { icon: AlignLeft, label: "Polling", isMedia: false },
  { icon: FileText, label: "Template", isMedia: false },
  { icon: MapPin, label: "Lokasi", isMedia: false },
];

export function ThreadDraftItem({
  draft,
  index,
  isFirst,
  isLast,
  showConnector,
  textareaRef,
  onContentChange,
  onAddMedia,
  onRemoveMedia,
  onVisibilityChange,
  onRemoveDraft,
  onAddThread,
  placeholder,
}: ThreadDraftItemProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const charCount = draft.content.length;
  const isNearLimit = charCount > 450;
  const isOverLimit = charCount > 500;

  return (
    <div className="flex gap-3">
      {/* Avatar + connector */}
      <div className="flex flex-col items-center flex-shrink-0">
        <Avatar
          src={mockCurrentUser.avatarUrl}
          size={isFirst ? "md" : "sm"}
          className={isFirst ? "w-9 h-9" : "w-8 h-8"}
        />
        {showConnector && (
          <div className="w-[2px] flex-1 mt-1.5 bg-[#3a3a3a] rounded-full min-h-[20px]" />
        )}
      </div>

      {/* Content area */}
      <div className="flex-1 pb-3 min-w-0">
        {/* Header row */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-semibold text-white leading-tight">
              {mockCurrentUser.username}
            </span>
            {!isFirst && (
              <span className="text-[12px] text-[#6b6b6b]">
                › Tambahkan topik
              </span>
            )}
          </div>

          {/* Remove button (only on non-first items) */}
          {!isFirst && (
            <button
              onClick={onRemoveDraft}
              className="w-6 h-6 flex items-center justify-center text-[#6b6b6b] hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={draft.content}
          onChange={(e) => onContentChange(e.target.value)}
          placeholder={
            placeholder ??
            (isFirst ? "Apa yang baru?" : "Tambahkan ke utas")
          }
          maxLength={600}
          rows={1}
          className={cn(
            "w-full bg-transparent text-[15px] text-white placeholder-[#6b6b6b]",
            "resize-none outline-none leading-relaxed",
            "min-h-[24px]"
          )}
          style={{ fieldSizing: "content" } as React.CSSProperties}
          onKeyDown={(e) => {
            if (e.key === "Enter" && e.metaKey) {
              onAddThread?.();
            }
          }}
        />

        {/* Media previews */}
        <MediaPreviewGrid
          previews={draft.mediaPreviews}
          onRemove={onRemoveMedia}
        />

        {/* Char counter near limit */}
        {isNearLimit && (
          <div className="flex justify-end mt-1">
            <span
              className={cn(
                "text-[12px] tabular-nums",
                isOverLimit ? "text-red-400" : "text-[#6b6b6b]"
              )}
            >
              {500 - charCount}
            </span>
          </div>
        )}

        {/* Toolbar */}
        <div className="flex items-center gap-0.5 mt-2 -ml-1">
          {toolbarItems.map((item) => (
            <button
              key={item.label}
              title={item.label}
              onClick={() => {
                if (item.isMedia) fileInputRef.current?.click();
              }}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#6b6b6b] hover:text-white hover:bg-white/10 transition-colors"
            >
              {item.icon ? (
                <item.icon size={18} strokeWidth={1.8} />
              ) : (
                <span className="text-[11px] font-bold tracking-tight">GIF</span>
              )}
            </button>
          ))}
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && onAddMedia(e.target.files)}
        />

        {/* Reply options + "anyone can reply" info */}
        {isLast && (
          <div className="mt-1">
            <ReplyOptionsSelector
              value={draft.visibility}
              onChange={onVisibilityChange}
            />
          </div>
        )}
      </div>
    </div>
  );
}