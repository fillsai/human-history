import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** Shared Next.js flat ESLint config for all apps. */
export const nextEslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    ".vercel/**",
    "playwright-report/**",
    "test-results/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default nextEslintConfig;
