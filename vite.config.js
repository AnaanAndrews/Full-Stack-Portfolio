import { resolve } from "node:path";
import { defineConfig } from "vite";

// Two pages: the portfolio (index.html) and the bare basket viewer (basket.html)
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        basket: resolve(import.meta.dirname, "basket.html"),
        heroV1: resolve(import.meta.dirname, "saved/hero-v1/index.html"),
        heroV2: resolve(import.meta.dirname, "saved/hero-v2/index.html"),
        heroV3: resolve(import.meta.dirname, "saved/hero-v3/index.html"),
      },
    },
  },
});
