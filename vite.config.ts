import inertia from "@inertiajs/vite"
import tailwindcss from "@tailwindcss/vite"
import { wgslVitePlugin } from "@vgpu/wgsl/loader-vite"
import react from "@vitejs/plugin-react"
import laravel from "laravel-vite-plugin"
import { defineConfig, lazyPlugins } from "vite-plus"

export default defineConfig({
  lint: {
    ignorePatterns: ["public/**", "bootstrap/ssr/**", "storage/**"],
    options: { denyWarnings: true, typeAware: true, typeCheck: true },
  },
  fmt: {
    printWidth: 100,
    tabWidth: 2,
    singleQuote: false,
    semi: false,
    singleAttributePerLine: false,
    htmlWhitespaceSensitivity: "css",
    ignorePatterns: [
      ".github/**",
      "public/**",
      "bootstrap/ssr/**",
      ".claude/**",
      ".codex/**",
      ".opencode/**",
      ".ai/**",
      ".agents/**",
      "composer.json",
      "resources/js/__registry__/**",
      "resources/js/components/ui/*",
      "resources/views/mail/*",
    ],
    sortTailwindcss: {
      functions: ["twMerge", "twJoin", "cx", "tv"],
      entryPoint: "resources/css/app.css",
    },
  },
  plugins: lazyPlugins(() => [
    laravel({
      input: ["resources/css/app.css", "resources/js/app.ts"],
      refresh: false,
      detectTls: false,
    }),
    inertia(),
    react(),
    tailwindcss(),
    wgslVitePlugin(),
  ]),
  server: {
    host: "localhost",
    watch: { ignored: ["**/storage/**"] },
  },
})
