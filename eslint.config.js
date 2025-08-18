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
      "js/bootstrap.js",
      "js/jquery-3.4.1.min.js",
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
      "prefer-const": "error",
      eqeqeq: "error",
      "no-eval": "error",
      semi: ["error", "always"],
      "no-console": "warn",
      "no-debugger": "error",
    },
  },
];
