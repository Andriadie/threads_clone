import { useNavigate } from "react-router-dom";
import { ThreadsLogo } from "@/components/ui/Icons";

export function SidebarLogo() {
  const navigate = useNavigate();

  return (
    <div className="mb-6 mt-2">
      <button
        onClick={() => navigate("/")}
        className="flex items-center justify-center w-12 h-12 rounded-xl hover:bg-white/5 transition-colors"
      >
        <ThreadsLogo size={28} className="text-white" />
      </button>
    </div>
  );
}
