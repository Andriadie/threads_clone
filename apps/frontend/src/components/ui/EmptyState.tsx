import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  message: string;
}

export function EmptyState({ icon: Icon, message }: EmptyStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-[#6b6b6b]">
      {Icon && <Icon size={48} strokeWidth={1} />}
      <p className="text-[16px]">{message}</p>
    </div>
  );
}
