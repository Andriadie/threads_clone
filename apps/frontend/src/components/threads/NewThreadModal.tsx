import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useNewThread } from "@/hooks/useNewThread";
import { ThreadDraftItem } from "@/components/threads/ThreadDraftItem";
import { ModalHeader } from "@/components/threads/ModalHeader";
import { ModalFooter } from "@/components/threads/ModalFooter";
import { AddThreadRow } from "@/components/threads/AddThreadRow";

interface NewThreadModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewThreadModal({ open, onClose }: NewThreadModalProps) {
  const {
    drafts,
    isSubmitting,
    setIsSubmitting,
    updateDraft,
    addThread,
    removeThread,
    addMedia,
    removeMedia,
    setVisibility,
    reset,
    hasContent,
    textareaRefs,
  } = useNewThread();

  // Focus first textarea on open
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        textareaRefs.current[0]?.focus();
      }, 100);
    }
  }, [open]);

  // Close on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) handleClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  const handleClose = () => {
    if (hasContent) {
      if (confirm("Buang utas ini?")) {
        reset();
        onClose();
      }
    } else {
      reset();
      onClose();
    }
  };

  const handlePost = async () => {
    if (!hasContent || isSubmitting) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSubmitting(false);
    reset();
    onClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-50 modal-backdrop animate-fade-in"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className={cn(
          "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
          "w-full max-w-[640px] z-50",
          "bg-[#181818] rounded-2xl shadow-2xl",
          "border border-[#2d2d2d]",
          "animate-scale-in",
          "max-h-[85vh] flex flex-col"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader onClose={handleClose} />

        {/* Draft list - scrollable */}
        <div className="overflow-y-auto flex-1 px-5 pt-4">
          {drafts.map((draft, index) => (
            <ThreadDraftItem
              key={index}
              draft={draft}
              index={index}
              isFirst={index === 0}
              isLast={index === drafts.length - 1}
              showConnector={index < drafts.length - 1 || drafts.length > 1}
              textareaRef={(el) => {
                textareaRefs.current[index] = el;
              }}
              onContentChange={(content) => updateDraft(index, { content })}
              onAddMedia={(files) => addMedia(index, files)}
              onRemoveMedia={(mi) => removeMedia(index, mi)}
              onVisibilityChange={(v) => setVisibility(index, v)}
              onRemoveDraft={() => removeThread(index)}
              onAddThread={addThread}
            />
          ))}

          <AddThreadRow onAddThread={addThread} />
        </div>

        <ModalFooter
          hasContent={hasContent}
          isSubmitting={isSubmitting}
          onPost={handlePost}
        />
      </div>
    </>
  );
}
