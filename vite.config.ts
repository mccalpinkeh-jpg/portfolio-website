import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "exclude-video-backups",
      async closeBundle() {
        // @ts-expect-error Node types are not installed in this project.
        const { rmSync } = await import("node:fs");
        rmSync("dist/videos_original", { force: true, recursive: true });
      },
    },
  ],
});
