import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 py-8">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto py-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          Reimagining Grooming
        </span>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-zinc-100 leading-tight">
          Elite Styling, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600">Server-Optimized</span>
        </h1>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
          Book top-tier stylists, experience interactive consultations, and manage your appointments seamlessly on a lightning-fast React architecture.
        </p>
        <div className="flex items-center gap-4 mt-4">
          <Link
            href="/booking"
            className="h-12 px-6 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-base transition-all hover:scale-105 hover:shadow-lg hover:shadow-amber-500/25"
          >
            Schedule Appointment
          </Link>
          <Link
            href="/reviews"
            className="h-12 px-6 flex items-center justify-center rounded-full border border-zinc-800 hover:bg-zinc-900/50 text-zinc-300 font-medium text-base transition-all"
          >
            Client Reviews
          </Link>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="border border-zinc-900 bg-zinc-900/20 p-6 rounded-2xl flex flex-col gap-3">
          <div className="text-2xl text-amber-500">💇‍♂️</div>
          <h3 className="text-lg font-semibold text-zinc-100">Master Stylists</h3>
          <p className="text-sm text-zinc-400">Our professionals hold years of industry-grade expertise in precision cuts and colors.</p>
        </div>
        <div className="border border-zinc-900 bg-zinc-900/20 p-6 rounded-2xl flex flex-col gap-3">
          <div className="text-2xl text-amber-500">✨</div>
          <h3 className="text-lg font-semibold text-zinc-100">Premium Products</h3>
          <p className="text-sm text-zinc-400">We utilize organic, vegan, and premium products to treat and restore your hair.</p>
        </div>
        <div className="border border-zinc-900 bg-zinc-900/20 p-6 rounded-2xl flex flex-col gap-3">
          <div className="text-2xl text-amber-500">⚡</div>
          <h3 className="text-lg font-semibold text-zinc-100">Seamless Flow</h3>
          <p className="text-sm text-zinc-400">Our instant booking wizard ensures you reserve your chair in under a minute.</p>
        </div>
      </section>
    </div>
  );
}
