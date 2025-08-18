// eslint.config.js
const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  {
    ignores: [
      "node_modules/**",
      "vendor/**",
      "**/*.min.js",
      "dist/**",
      "build/**",
      "coverage/**",
      "reports/**",
      ".github/**",
    ],
  },
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "script",
      globals: {
        ...globals.browser,
        ...globals.jquery,
      },
    },
    ...js.configs.recommended,
    rules: {
      "no-unused-vars": ["warn", { args: "none", varsIgnorePattern: "^_" }],
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: "error",
      "no-eval": "error",
      quotes: ["error", "single"],
      semi: ["error", "always"],
      "no-console": "warn",
      "no-debugger": "error",
    },
  },
];
