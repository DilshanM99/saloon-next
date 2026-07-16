"use server"; // Tells Next.js this file contains secure server execution entry points

import { redirect } from "next/navigation";
import { addBooking } from "@/lib/db";

export async function createBooking(formData: FormData) {
  // 1. Extract values from form fields (matching the 'name' attribute of inputs)
  const serviceId = formData.get("serviceId") as string;
  const customerName = formData.get("customerName") as string;
  const customerEmail = formData.get("customerEmail") as string;
  const bookingDate = formData.get("bookingDate") as string;
  const stylistName = formData.get("stylistName") as string;

  // 2. Server-side Validation
  if (!serviceId || !customerName || !customerEmail || !bookingDate || !stylistName) {
    throw new Error("Validation failed: All fields are required.");
  }

  // 3. Database mutation
  await addBooking({
    serviceId,
    customerName,
    customerEmail,
    bookingDate,
    stylistName,
  });

  // 4. Redirect the client to the success page
  redirect("/booking/success");
}
