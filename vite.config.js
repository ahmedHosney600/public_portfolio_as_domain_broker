import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";
import Sitemap from "vite-plugin-sitemap";

export default defineConfig({
  plugins: [
    tailwindcss(),
    svgr(),
    Sitemap({
      hostname: "https://www.ahmedhosney.com", // Replace with your actual domain
      // Optional: Add dynamic routes if you have them
      // dynamicRoutes: ['/blog/post-1', '/products/item-a'],
      // Optional: Exclude certain routes
      // exclude: ['/admin', '/private'],
    }),
  ],
});
