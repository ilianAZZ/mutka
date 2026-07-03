// Root ESLint flat config. Lints the desktop app source, repo-local dev modules,
// and build scripts. The website (apps/website) is intentionally excluded: Next.js
// runs its own typecheck/build, and mixing its config here adds noise.
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

export default tseslint.config(
  {
    // Nothing here is authored by us or is worth linting.
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/.next/**",
      "apps/website/**",
      "apps/desktop/src-tauri/**",
      "**/*.d.ts",
    ],
  },

  // Base JS + TS rules for everything we lint.
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // A leading underscore marks an intentionally-unused binding (e.g. `_args`).
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
      ],
    },
  },

  // Desktop React app: browser globals + React hooks rules.
  {
    files: ["apps/desktop/src/**/*.{ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    languageOptions: {
      globals: { ...globals.browser, ...globals.es2021 },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // rules-of-hooks stays an error (real bugs). The newer React-Compiler
      // advisories flag legitimate existing patterns, so surface them as warnings
      // to clean up over time rather than block the commit gate.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/incompatible-library": "warn",
      "react-hooks/exhaustive-deps": "warn",
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },

  // CommonJS config files (commitlint.config.cjs, etc.) use `module`/`require`.
  {
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { ...globals.node },
    },
  },

  // Dev modules + template module code run as plain ESM in a worker/Node context.
  {
    files: ["apps/desktop/dev-modules/**/*.js", "apps/create-module/**/*.{js,mjs}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, ...globals.es2021 },
    },
  },

  // Build/release scripts run in Node.
  {
    files: ["scripts/**/*.{js,mjs}", "apps/**/*.mjs"],
    languageOptions: {
      globals: { ...globals.node, ...globals.es2021 },
    },
  },
);
