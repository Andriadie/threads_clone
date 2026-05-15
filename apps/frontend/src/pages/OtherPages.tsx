import { Search } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchBar } from "@/components/ui/SearchBar";

export function SearchPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-[#6b6b6b]">
      <EmptyState icon={Search} message="Cari pengguna & utas" />
      <SearchBar placeholder="Cari..." />
    </div>
  );
}

export function ActivityPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-[#6b6b6b]">
      <EmptyState message="Tidak ada aktivitas terbaru" />
    </div>
  );
}

export function ProfilePage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-[#6b6b6b]">
      <EmptyState message="Halaman profil" />
    </div>
  );
}
