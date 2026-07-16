export default function ReviewsLoading() {
  return (
    <div className="max-w-2xl mx-auto py-8 flex flex-col gap-8">
      {/* Title skeleton */}
      <div className="flex flex-col gap-2 animate-pulse">
        <div className="h-8 w-64 bg-zinc-800 rounded-lg"></div>
        <div className="h-4 w-96 bg-zinc-800 rounded-md"></div>
      </div>

      {/* Grid skeleton */}
      <div className="flex flex-col gap-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="border border-zinc-900 bg-zinc-900/10 p-6 rounded-xl flex flex-col gap-3 animate-pulse">
            <div className="h-4 w-24 bg-zinc-850 rounded"></div>
            <div className="h-3 w-full bg-zinc-850 rounded"></div>
            <div className="h-3 w-5/6 bg-zinc-850 rounded"></div>
            <div className="h-3.5 w-32 bg-zinc-850 rounded mt-1"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
