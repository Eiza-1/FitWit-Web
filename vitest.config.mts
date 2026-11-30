import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@\//, replacement: root },
      // Outside Next's server bundle this marker package throws on import.
      { find: "server-only", replacement: `${root}tests/unit/empty.ts` },
    ],
  },
  test: { include: ["tests/unit/**/*.test.ts"], testTimeout: 30_000 },
});
