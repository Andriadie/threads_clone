import { useState, useRef, useCallback } from "react";
import type { ThreadVisibility, CreateThreadPayload } from "@threads-clone/shared";

export interface ThreadDraft {
  content: string;
  mediaFiles: File[];
  mediaPreviews: string[];
  visibility: ThreadVisibility;
}

export interface NewThreadState {
  drafts: ThreadDraft[];
  isSubmitting: boolean;
}

const createEmptyDraft = (): ThreadDraft => ({
  content: "",
  mediaFiles: [],
  mediaPreviews: [],
  visibility: "public",
});

export function useNewThread() {
  const [drafts, setDrafts] = useState<ThreadDraft[]>([createEmptyDraft()]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRefs = useRef<(HTMLTextAreaElement | null)[]>([]);

  const updateDraft = useCallback(
    (index: number, updates: Partial<ThreadDraft>) => {
      setDrafts((prev) =>
        prev.map((d, i) => (i === index ? { ...d, ...updates } : d))
      );
    },
    []
  );

  const addThread = useCallback(() => {
    setDrafts((prev) => [...prev, createEmptyDraft()]);
    // Focus new textarea after render
    setTimeout(() => {
      const lastRef = textareaRefs.current[drafts.length];
      lastRef?.focus();
    }, 50);
  }, [drafts.length]);

  const removeThread = useCallback((index: number) => {
    setDrafts((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const addMedia = useCallback((index: number, files: FileList) => {
    const newFiles = Array.from(files).slice(0, 4);
    const previews = newFiles.map((f) => URL.createObjectURL(f));
    setDrafts((prev) =>
      prev.map((d, i) => {
        if (i !== index) return d;
        const combined = [...d.mediaFiles, ...newFiles].slice(0, 4);
        const combinedPreviews = [...d.mediaPreviews, ...previews].slice(0, 4);
        return { ...d, mediaFiles: combined, mediaPreviews: combinedPreviews };
      })
    );
  }, []);

  const removeMedia = useCallback((draftIndex: number, mediaIndex: number) => {
    setDrafts((prev) =>
      prev.map((d, i) => {
        if (i !== draftIndex) return d;
        const files = d.mediaFiles.filter((_, mi) => mi !== mediaIndex);
        const previews = d.mediaPreviews.filter((_, mi) => mi !== mediaIndex);
        return { ...d, mediaFiles: files, mediaPreviews: previews };
      })
    );
  }, []);

  const setVisibility = useCallback(
    (index: number, visibility: ThreadVisibility) => {
      updateDraft(index, { visibility });
    },
    [updateDraft]
  );

  const reset = useCallback(() => {
    setDrafts([createEmptyDraft()]);
    setIsSubmitting(false);
  }, []);

  const buildPayload = useCallback((): CreateThreadPayload[] => {
    return drafts
      .filter((d) => d.content.trim() || d.mediaFiles.length > 0)
      .map((d) => ({
        content: d.content.trim(),
        visibility: d.visibility,
        media: d.mediaPreviews.map((url, i) => ({
          type: "image" as const,
          url,
          altText: `Media ${i + 1}`,
        })),
      }));
  }, [drafts]);

  const hasContent = drafts.some(
    (d) => d.content.trim().length > 0 || d.mediaFiles.length > 0
  );

  return {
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
    buildPayload,
    hasContent,
    textareaRefs,
  };
}
