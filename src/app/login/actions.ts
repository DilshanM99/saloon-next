"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signToken } from "@/lib/auth";

// Hardcoded mock user for testing authentication
const ADMIN_USER = {
  email: "admin@saloonnext.com",
  password: "password123",
};

export async function login(prevState: unknown, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Verify credentials
  if (email !== ADMIN_USER.email || password !== ADMIN_USER.password) {
    return { error: "Invalid email or password." };
  }

  // Generate signed JWT
  const token = await signToken({ email, role: "admin" });
  
  // Set in an HTTP-only secure cookie
  const cookieStore = await cookies();
  cookieStore.set("auth-token", token, {
    httpOnly: true, // Prevents JavaScript client access (defense against XSS)
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict", // Prevents cross-site cookie transmission
    maxAge: 7200, // 2 hours in seconds
  });

  redirect("/admin");
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("auth-token");
  redirect("/login");
}
