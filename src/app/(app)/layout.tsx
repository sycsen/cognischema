
import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import UserMenu from "./ui/UserMenu";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect("/login");
  

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-950">
          <div className="px-6 py-5 border-b border-slate-800">
            <Link href="/dashboard" className="text-lg font-semibold">
              Cognischema
            </Link>
            <p className="text-xs text-slate-400 mt-1">Knowledge Hub</p>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-1">
            <Link
              href="/dashboard"
              className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-900"
            >
              Dashboard
            </Link>
            <Link
              href="/settings"
              className="block rounded-xl px-3 py-2 text-sm hover:bg-slate-900"
            >
              Settings
            </Link>
          </nav>

          <div className="px-4 py-4 border-t border-slate-800 text-xs text-slate-500">
            Signed in as
            <div className="truncate text-slate-300">{session.user.email}</div>
          </div>
        </aside>

        {/* Main column */}
        <div className="flex-1 flex flex-col">
          {/* Top bar */}
          <header className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-950 px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              {/* Mobile “brand” (sidebar hidden on mobile) */}
              <Link href="/dashboard" className="md:hidden font-semibold">
                Cognischema
              </Link>

              {/* Placeholder search (add later) */}
              <div className="hidden sm:block text-sm text-slate-400">
                Search coming soon
              </div>
            </div>

            {/* User menu / sign out */}
            <UserMenu email={session.user.email} />
          </header>

          <main className="flex-1 px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
