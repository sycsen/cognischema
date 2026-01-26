"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginForm() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, name }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Registration failed.");
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: true,
        callbackUrl: "/dashboard",
      });

      // Usually redirect happens automatically; result only helpful if redirect=false.
      if (result?.error) throw new Error("Invalid email or password.");
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      {mode === "register" && (
        <div>
          <label className="block text-sm mb-1">Name (optional)</label>
          <input
            className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>
      )}

      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Password</label>
        <input
          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          required
        />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-50 px-4 py-2 text-sm font-semibold"
      >
        {loading ? "Working..." : mode === "register" ? "Create account" : "Sign in"}
      </button>

      <button
        type="button"
        className="w-full text-sm text-slate-300 hover:text-white"
        onClick={() => setMode(mode === "signin" ? "register" : "signin")}
      >
        {mode === "signin"
          ? "Need an account? Create one"
          : "Already have an account? Sign in"}
      </button>
    </form>
  );
}
