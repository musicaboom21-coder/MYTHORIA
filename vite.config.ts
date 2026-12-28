import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/MYTHORIA/",
  plugins: [react()],
  server: {
    host: "0.0.0.0"
  }
});
