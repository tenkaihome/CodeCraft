
"use client";
import { ReactNode, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import DonateModal from "./DonateModal";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isDonateOpen, setDonateOpen] = useState(false);
  return (
    <div className="flex h-screen w-full bg-zinc-100 dark:bg-black p-4 gap-4">
      <div className="h-full rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-white/10">
        <Sidebar isOpen={isSidebarOpen} />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden gap-4">
        <div className="rounded-3xl overflow-hidden shadow-sm border border-black/5 dark:border-white/5 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl">
            <Topbar onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} onOpenDonate={() => setDonateOpen(true)} />
        </div>
        <main className="flex-1 overflow-y-auto rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-black/5 dark:border-white/5 p-4 sm:p-8">
            {children}
        </main>
      </div>
      <DonateModal isOpen={isDonateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
