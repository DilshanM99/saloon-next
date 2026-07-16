"use client";

import { useActionState } from "react"; // Next.js 15 state hook for forms
import { login } from "./actions";

export default function LoginPage() {
  // useActionState manages the Server Action return value (errors)
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <div className="max-w-md mx-auto py-16 flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Staff Portal</h1>
        <p className="text-sm text-zinc-500 mt-1">Log in to manage appointments.</p>
      </div>

      <form action={formAction} className="flex flex-col gap-4 bg-zinc-900/10 border border-zinc-900 p-8 rounded-2xl">
        {state?.error && (
          <div className="bg-red-500/10 border border-red-500/35 text-red-400 p-3 rounded-lg text-sm">
            {state.error}
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-semibold text-zinc-400">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            defaultValue="admin@saloonnext.com"
            className="h-10 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-xs font-semibold text-zinc-400">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            defaultValue="password123"
            className="h-10 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="h-11 mt-4 rounded-full font-bold bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-colors uppercase text-sm tracking-wide"
        >
          {isPending ? "Authenticating..." : "Login"}
        </button>
      </form>
    </div>
  );
}
