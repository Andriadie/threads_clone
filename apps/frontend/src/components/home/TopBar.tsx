import { ThreadsLogo } from "@/components/ui/Icons";

export function TopBar() {
  return (
    <div className="sticky top-0 z-40 flex items-center justify-center py-3 bg-[#101010]/90 backdrop-blur-md border-b border-[#2d2d2d]/50">
      <ThreadsLogo size={32} className="text-white" />
    </div>
  );
}
