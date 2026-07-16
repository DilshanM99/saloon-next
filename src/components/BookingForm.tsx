"use client";

import { useFormStatus } from "react-dom"; // Hook to access form submission status
import { createBooking } from "@/app/booking/actions";
import { Service } from "@/lib/db";

interface BookingFormProps {
  services: Service[];
}

export default function BookingForm({ services }: BookingFormProps) {
  return (
    <form action={createBooking} className="flex flex-col gap-6 bg-zinc-900/10 border border-zinc-900 p-8 rounded-2xl">
      {/* Service Selection */}
      <div className="flex flex-col gap-2">
        <label htmlFor="serviceId" className="text-sm font-semibold text-zinc-300">Select Service</label>
        <select
          id="serviceId"
          name="serviceId"
          required
          className="h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
        >
          <option value="">-- Choose a service --</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} (${s.price})
            </option>
          ))}
        </select>
      </div>

      {/* Stylist Selection */}
      <div className="flex flex-col gap-2">
        <label htmlFor="stylistName" className="text-sm font-semibold text-zinc-300">Preferred Stylist</label>
        <select
          id="stylistName"
          name="stylistName"
          required
          className="h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
        >
          <option value="">-- Choose a stylist --</option>
          <option value="Alex Rivers">Alex Rivers (Master Stylist)</option>
          <option value="Jordan Vance">Jordan Vance (Color Specialist)</option>
          <option value="Taylor Quinn">Taylor Quinn (Beard Artist)</option>
        </select>
      </div>

      {/* Name Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="customerName" className="text-sm font-semibold text-zinc-300">Your Full Name</label>
        <input
          type="text"
          id="customerName"
          name="customerName"
          placeholder="e.g. John Doe"
          required
          className="h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Email Input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="customerEmail" className="text-sm font-semibold text-zinc-300">Email Address</label>
        <input
          type="email"
          id="customerEmail"
          name="customerEmail"
          placeholder="e.g. john@example.com"
          required
          className="h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Date Picker */}
      <div className="flex flex-col gap-2">
        <label htmlFor="bookingDate" className="text-sm font-semibold text-zinc-300">Appointment Date & Time</label>
        <input
          type="datetime-local"
          id="bookingDate"
          name="bookingDate"
          required
          className="h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm focus:border-amber-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Submit Button (leveraging useFormStatus) */}
      <SubmitButton />
    </form>
  );
}

// Sub-component to manage its own form status
function SubmitButton() { 
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`h-12 w-full mt-2 rounded-full font-bold text-sm tracking-wide uppercase transition-all duration-300
        ${pending 
          ? "bg-zinc-800 text-zinc-500 cursor-not-allowed" 
          : "bg-amber-500 hover:bg-amber-400 text-zinc-950 hover:shadow-lg hover:shadow-amber-500/20 active:scale-[0.98]"
        }`}
    >
      {pending ? "Scheduling Chair..." : "Complete Booking"}
    </button>
  );
}
