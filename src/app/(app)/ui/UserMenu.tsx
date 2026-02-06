"use client";

import { signOut } from "next-auth/react";

export default function UserMenu({ email }: { email: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="hidden sm:block text-sm text-slate-300 truncate max-w-[240px]">
        {email}
      </div>

      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm hover:bg-slate-800"
      >
        Sign out
      </button>
    </div>
  );
}
