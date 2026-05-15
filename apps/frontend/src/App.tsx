import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { NewThreadModal } from "@/components/threads/NewThreadModal";
import { HomePage } from "@/pages/HomePage";
import { SearchPage, ActivityPage, ProfilePage } from "@/pages/OtherPages";

export default function App() {
  const [newThreadOpen, setNewThreadOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#101010] text-white flex">
      {/* Sidebar */}
      <Sidebar onNewThread={() => setNewThreadOpen(true)} />

      {/* Main content - offset by sidebar width */}
      <main className="flex-1 ml-[72px] flex justify-center rounded-lg ">
        <div className="w-full max-w-[620px] min-h-screen flex flex-col  bg-[rgb(28,28,28)]">
          <Routes>
            <Route
              path="/"
              element={<HomePage onNewThread={() => setNewThreadOpen(true)} />}
            />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </div>
      </main>

      {/* New Thread Modal */}
      <NewThreadModal
        open={newThreadOpen}
        onClose={() => setNewThreadOpen(false)}
      />
    </div>
  );
}
