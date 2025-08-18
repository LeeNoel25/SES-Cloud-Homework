//playwright.config.js
const { devices } = require("@playwright/test");

module.exports = {
  testDir: "./tests",
  use: {
    baseURL: "http://localhost:8080",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  reporter: [["html", { open: "never" }]],
};
