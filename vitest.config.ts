import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node", // Using Node.js env for authentication library testing
    globals: true, // Enables Jest-like global APIs like describe, test, expect
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
