import { getReviews } from "@/lib/db";

// Force Next.js to dynamically render the component on every request (bypassing default build-time cache)
export const revalidate = 0;

export default async function ReviewsPage() {
  // Direct server-side database call
  const reviews = await getReviews();

  return (
    <div className="max-w-2xl mx-auto py-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Customer Testimonials</h1>
        <p className="text-sm text-zinc-400">See what our clients say about their grooming experience.</p>
      </div>

      <div className="flex flex-col gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="border border-zinc-900 bg-zinc-900/30 p-6 rounded-xl flex flex-col gap-2 hover:border-zinc-800 transition-colors">
            <div className="text-amber-500 text-sm tracking-widest">
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </div>
            <p className="text-zinc-300 italic">&quot;{review.comment}&quot;</p>
            <div className="flex items-center justify-between text-xs text-zinc-500 font-semibold mt-1">
              <span>— {review.author}</span>
              <span>{review.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
