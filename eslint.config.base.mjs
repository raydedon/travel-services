import js from "@eslint/js"
import eslintConfigPrettier from "eslint-config-prettier"
import reactHooks from "eslint-plugin-react-hooks"
import turbo from "eslint-plugin-turbo"
import { defineConfig, globalIgnores } from "eslint/config"
import globals from "globals"
import tseslint from "typescript-eslint"

/** Shared ESLint rules; each workspace's eslint.config.mjs extends this. */
export default defineConfig(
  globalIgnores([".next/**", "out/**", "dist/**", "next-env.d.ts"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    plugins: { turbo },
    rules: {
      "turbo/no-undeclared-env-vars": "warn",
      "no-restricted-syntax": [
        "warn",
        {
          selector: 'ImportDeclaration > Literal[raw=/^"/]',
          message: "Use single quotes in import paths.",
        },
      ],
    },
  },
  eslintConfigPrettier
)
