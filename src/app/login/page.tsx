import LoginForm from "./ui/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-950 p-6">
        <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
        <p className="text-sm text-slate-400 mb-6">
          Use your email and password to access your notes.
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
