import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface MediaPreviewGridProps {
  previews: string[];
  onRemove: (index: number) => void;
}

export function MediaPreviewGrid({ previews, onRemove }: MediaPreviewGridProps) {
  if (previews.length === 0) return null;

  const gridClass =
    previews.length === 1
      ? "grid-cols-1"
      : previews.length === 2
      ? "grid-cols-2"
      : previews.length === 3
      ? "grid-cols-3"
      : "grid-cols-2";

  return (
    <div className={cn("grid gap-1.5 mt-3 rounded-2xl overflow-hidden", gridClass)}>
      {previews.map((src, idx) => (
        <div key={idx} className="relative aspect-square group">
          <img
            src={src}
            alt={`Media ${idx + 1}`}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => onRemove(idx)}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X size={12} className="text-white" />
          </button>
        </div>
      ))}
    </div>
  );
}
