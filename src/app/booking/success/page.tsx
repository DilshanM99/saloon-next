import Link from "next/link";

export default function BookingSuccessPage() {
  return (
    <div className="max-w-md mx-auto py-16 text-center flex flex-col items-center gap-6">
      <div className="h-16 w-16 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center text-4xl text-amber-500 animate-bounce">
        ✓
      </div>
      
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Booking Confirmed!</h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Your chair is reserved. We&apos;ve sent a confirmation email with appointment details to your inbox.
        </p>
      </div>

      <div className="flex gap-4 mt-4 w-full">
        <Link
          href="/"
          className="flex-1 h-12 flex items-center justify-center rounded-full bg-zinc-900 hover:bg-zinc-850 text-zinc-200 border border-zinc-800 font-semibold transition-all"
        >
          Go Home
        </Link>
        <Link
          href="/booking"
          className="flex-1 h-12 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold transition-all"
        >
          Book Another
        </Link>
      </div>
    </div>
  );
}
