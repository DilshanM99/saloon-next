import { SignJWT, jwtVerify } from "jose";

// Ensure the secret key is at least 32 characters long
const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || "super-secret-key-that-is-at-least-32-characters-long"
);

// Sign details into a JWT
export async function signToken(payload: { email: string; role: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h") // Session valid for 2 hours
    .sign(SECRET_KEY);
}

// Verify and decode a JWT
export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload;
  } catch {
    return null; // Invalid signature or expired
  }
}
