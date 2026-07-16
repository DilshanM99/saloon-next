import { describe, test, expect } from "vitest";
import { signToken, verifyToken } from "./auth";

describe("Authentication Utility Tests", () => {
  const testPayload = {
    email: "admin@saloonnext.com",
    role: "admin",
  };

  test("should generate a valid signed JWT", async () => {
    const token = await signToken(testPayload);
    
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");
    // A JWT string consists of 3 Base64 segments separated by dots (.)
    expect(token.split(".").length).toBe(3);
  });

  test("should successfully verify a valid JWT and return payload details", async () => {
    const token = await signToken(testPayload);
    const decoded = await verifyToken(token);
    
    expect(decoded).not.toBeNull();
    expect(decoded?.email).toBe(testPayload.email);
    expect(decoded?.role).toBe(testPayload.role);
  });

  test("should reject and return null for invalid or tampered JWTs", async () => {
    const tamperedToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalidpayload.invalidsignature";
    const decoded = await verifyToken(tamperedToken);
    
    expect(decoded).toBeNull();
  });
});
