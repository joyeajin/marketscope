import vue from "@vitejs/plugin-vue";
// import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: {
    port: 5175,
    strictPort: true,
  },
  test: {
    environment: "jsdom",
  },
});
