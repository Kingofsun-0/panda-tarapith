import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base './' makes asset paths relative, so the site works at
// https://<username>.github.io/<repo-name>/ without hard-coding the repo name.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
