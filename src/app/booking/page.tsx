import BookingForm from "@/components/BookingForm";
import Tooltip from "@/components/Tooltip";
import { getServices } from "@/lib/db";
import Link from "next/link";

const SERVICES = [
    {
        id: "sig-cut",
        name: "Signature Haircut",
        price: 65,
        duration: "45 min",
        description: "Includes professional hair wash, customized styling consultation, precision cut, and signature blow-dry styling.",
    },
    {
        id: "balayage",
        name: "Classic Balayage",
        price: 180,
        duration: "120 min",
        description: "Hand-painted highlights for a natural, sun-kissed look. Includes toner treatment and blowout finish.",
    },
    {
        id: "beard-trim",
        name: "Royal Beard Grooming",
        price: 45,
        duration: "30 min",
        description: "Detail beard shaping with warm towel, premium beard oils application, and straight-razor cheek line cleanup.",
    },
];

export default async function BookingPage() {

    const services = await getServices();
    return (
        <div className="max-w-2xl mx-auto py-8 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Book an Appointment</h1>
                <p className="text-sm text-zinc-400">Complete the form below to reserve your styling session.</p>
            </div>




            <div className="flex flex-col gap-4">
                {SERVICES.map((service) => (
                    <div
                        key={service.id}
                        className="group border border-zinc-900 bg-zinc-900/20 hover:bg-zinc-900/40 p-6 rounded-2xl flex items-center justify-between transition-all hover:border-zinc-800"
                    >
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-zinc-100 group-hover:text-amber-500 transition-colors">
                                    <Link href={`/services/${service.id}`}>
                                        {service.name}
                                    </Link>
                                </span>

                                {/* Integrating the Client Component inside a Server Component */}
                                <Tooltip content={service.description}>
                                    <span className="text-zinc-600 hover:text-zinc-400 text-sm">ℹ️</span>
                                </Tooltip>
                            </div>
                            <span className="text-xs text-zinc-500">{service.duration}</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="font-bold text-zinc-200">${service.price}</span>
                            <button className="bg-zinc-900 group-hover:bg-amber-500 text-zinc-400 group-hover:text-zinc-950 px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all">
                                Select
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Render the Client Form, passing server-fetched data as props */}
      <BookingForm services={services} />
        </div>
    );
}
