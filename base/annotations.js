// @ts-check

/**
 * Test annotations — attach structured metadata to Playwright tests
 * so the HTML report carries severity, category, and bug-ID context.
 *
 * Usage inside a spec file:
 *
 *   const { annotate } = require("../base/annotations");
 *
 *   test("my test", async ({ page }, testInfo) => {
 *     annotate(testInfo, { severity: "critical", category: "security", bugId: "BUG-002" });
 *     // ... assertions
 *   });
 */

/** @typedef {"critical"|"high"|"medium"|"low"} Severity */
/** @typedef {"functional"|"security"|"data-integrity"|"ui"|"accessibility"|"performance"} Category */

/**
 * Attach severity, category, and optional bug ID to a test.
 *
 * @param {import("@playwright/test").TestInfo} testInfo
 * @param {{ severity?: Severity; category?: Category; bugId?: string; description?: string }} meta
 */
function annotate(testInfo, { severity, category, bugId, description } = {}) {
  if (severity) {
    testInfo.annotations.push({ type: "severity", description: severity });
  }
  if (category) {
    testInfo.annotations.push({ type: "category", description: category });
  }
  if (bugId) {
    testInfo.annotations.push({ type: "bug_id", description: bugId });
  }
  if (description) {
    testInfo.annotations.push({ type: "description", description });
  }
}

/**
 * Shorthand severity helpers — adds just the severity annotation.
 */
const severity = {
  /** @param {import("@playwright/test").TestInfo} t */
  critical: (t) => annotate(t, { severity: "critical" }),
  /** @param {import("@playwright/test").TestInfo} t */
  high:     (t) => annotate(t, { severity: "high" }),
  /** @param {import("@playwright/test").TestInfo} t */
  medium:   (t) => annotate(t, { severity: "medium" }),
  /** @param {import("@playwright/test").TestInfo} t */
  low:      (t) => annotate(t, { severity: "low" }),
};

module.exports = { annotate, severity };
