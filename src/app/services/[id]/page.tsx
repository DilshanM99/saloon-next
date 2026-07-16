import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceById } from "@/lib/db";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  // Await the dynamic parameters (standard practice in modern Next.js)
  const { id } = await params;
  
  // Direct server-side lookup
  const service = await getServiceById(id);

  // If service doesn't exist, trigger the built-in 404 handler
  if (!service) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto py-8 flex flex-col md:flex-row gap-8 items-start">
      {/* Dynamic Image Container */}
      <div className="w-full md:w-1/2 aspect-[4/3] relative overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10">
        <Image
          src={service.imageUrl}
          alt={service.name}
          fill // Tells the image to fill the relative parent container
          sizes="(max-w-768px) 100vw, 50vw" // Responsive sizes for performance
          priority // Prioritizes loading this hero image immediately
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Details Area */}
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-500">
            {service.category}
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100">{service.name}</h1>
          <p className="text-sm text-zinc-500">{service.duration} mins of treatment</p>
        </div>

        <p className="text-zinc-300 leading-relaxed">{service.description}</p>

        <div className="flex items-center justify-between border-t border-zinc-900 pt-6 mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-zinc-500">Price</span>
            <span className="text-3xl font-extrabold text-amber-500">${service.price}</span>
          </div>
          <Link
            href="/booking"
            className="bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 py-3 rounded-full font-bold transition-all hover:scale-105 hover:shadow-lg hover:shadow-amber-500/20"
          >
            Select in Wizard
          </Link>
        </div>
      </div>
    </div>
  );
}
