import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";

/** Layout shell with sidebar navigation and main content area. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Sidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
