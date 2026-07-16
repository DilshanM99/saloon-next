import { logout } from "@/app/login/actions";

export default function AdminPage() {
  return (
    <div className="max-w-2xl mx-auto py-8 flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-zinc-900 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">Admin Control Panel</h1>
          <p className="text-sm text-zinc-500 mt-1">Authorized styling console access.</p>
        </div>
        
        {/* Logout Form Triggering Server Action */}
        <form action={logout}>
          <button type="submit" className="bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 px-4 py-2 rounded-full text-xs font-semibold">
            Log Out
          </button>
        </form>
      </div>

      <div className="bg-amber-500/5 border border-amber-500/10 p-6 rounded-2xl">
        <h3 className="text-lg font-bold text-amber-500">🔒 Secure Connection Authenticated</h3>
        <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
          This dashboard is guarded by a Next.js Edge Middleware layer. The server validated your stateless HTTP-only JWT token before letting you view this payload.
        </p>
      </div>
    </div>
  );
}
