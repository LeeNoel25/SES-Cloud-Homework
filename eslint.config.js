// eslint.config.js
const js = require("@eslint/js");
const globals = require("globals");
const html = require("eslint-plugin-html");

module.exports = [
  {
    ignores: [
      "node_modules/**",
      "vendor/**",
      "dist/**",
      "build/**",
      "coverage/**",
      "reports/**",
      ".github/**",
      "**/*.min.js",
      "js/bootstrap*.js",
      "js/jquery*.js",
    ],
  },
  {
    files: ["**/*.html"],
    plugins: { html },
    processor: "html/html",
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
