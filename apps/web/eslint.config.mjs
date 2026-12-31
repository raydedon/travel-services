import nextPlugin from "@next/eslint-plugin-next"
import { defineConfig } from "eslint/config"

import base from "../../eslint.config.base.mjs"

export default defineConfig(base, {
  plugins: { "@next/next": nextPlugin },
  rules: {
    ...nextPlugin.configs.recommended.rules,
    ...nextPlugin.configs["core-web-vitals"].rules,
  },
})
