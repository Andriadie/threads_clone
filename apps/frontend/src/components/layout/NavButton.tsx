import { cn } from "@/lib/utils";

interface NavButtonProps {
  id: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export function NavButton({ icon, label, isActive, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={cn(
        "nav-item w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-150",
        isActive
          ? "text-white"
          : "text-[#6b6b6b] hover:text-white hover:bg-white/8"
      )}
    >
      {icon}
    </button>
  );
}
