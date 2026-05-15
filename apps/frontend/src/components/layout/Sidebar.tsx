import { useLocation, useNavigate } from "react-router-dom";
import { Home, Search, PlusSquare, Heart, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Icons";
import { SidebarLogo } from "@/components/layout/SidebarLogo";
import { NavButton } from "@/components/layout/NavButton";
import { mockCurrentUser } from "@/lib/mock-data";

interface NavItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  path?: string;
  action?: string;
}

interface SidebarProps {
  onNewThread: () => void;
}

export function Sidebar({ onNewThread }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: NavItem[] = [
    {
      id: "home",
      icon: <Home size={26} strokeWidth={location.pathname === "/" ? 2.5 : 1.8} />,
      label: "Beranda",
      path: "/",
    },
    {
      id: "search",
      icon: <Search size={26} strokeWidth={1.8} />,
      label: "Cari",
      path: "/search",
    },
    {
      id: "new",
      icon: <PlusSquare size={26} strokeWidth={1.8} />,
      label: "Utas baru",
      action: "new-thread",
    },
    {
      id: "activity",
      icon: <Heart size={26} strokeWidth={1.8} />,
      label: "Aktivitas",
      path: "/activity",
    },
    {
      id: "profile",
      icon: (
        <Avatar
          src={mockCurrentUser.avatarUrl}
          size="sm"
          className={cn(
            "ring-2 transition-all",
            location.pathname.startsWith("/profile")
              ? "ring-white"
              : "ring-transparent"
          )}
        />
      ),
      label: "Profil",
      path: "/profile",
    },
  ];

  const handleNavClick = (item: NavItem) => {
    if (item.action === "new-thread") {
      onNewThread();
      return;
    }
    if (item.path) {
      navigate(item.path);
    }
  };

  const isActive = (item: NavItem) => {
    if (!item.path) return false;
    if (item.path === "/") return location.pathname === "/";
    return location.pathname.startsWith(item.path);
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-[72px] flex flex-col items-center py-4 z-50 border-r border-[#2d2d2d]/60">
      <SidebarLogo />

      {/* Nav Items */}
      <nav className="flex flex-col items-center gap-1 flex-1 pt-20">
        {navItems.map((item) => (
          <NavButton
            key={item.id}
            id={item.id}
            icon={item.icon}
            label={item.label}
            isActive={isActive(item)}
            onClick={() => handleNavClick(item)}
          />
        ))}
      </nav>

      {/* Bottom menu */}
      <div className="mt-auto">
        <button
          title="Menu"
          className="nav-item w-12 h-12 rounded-xl flex items-center justify-center text-[#6b6b6b] hover:text-white hover:bg-white/8"
        >
          <Menu size={24} strokeWidth={1.8} />
        </button>
      </div>
    </aside>
  );
}
