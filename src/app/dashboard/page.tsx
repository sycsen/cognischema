import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await auth();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-slate-300 mt-2">
        Logged in as: {session?.user?.email}
      </p>
    </main>
  );
}
