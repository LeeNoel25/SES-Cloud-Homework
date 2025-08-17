// eslint.config.js
const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "build/**",
      "coverage/**",
      "reports/**",
      "*.min.js",
      "vendor/**",
    ],
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "script",
      globals: {
        ...globals.browser,
      },
    },
    ...js.configs.recommended,
    rules: {
      "no-console": "warn",
      "no-debugger": "error",
      "no-unused-vars": "error",
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: "error",
      "no-eval": "error",
      indent: ["error", 2],
      quotes: ["error", "single"],
      semi: ["error", "always"],
      "comma-dangle": ["error", "never"],
      "space-before-blocks": "error",
      "keyword-spacing": "error",
      curly: "error",
      "dot-notation": "error",
      "no-alert": "warn",
      "prefer-template": "error",
      "no-duplicate-imports": "error",
    },
  },
];
