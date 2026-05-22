// @ts-check

/**
 * TestReporter — lightweight utility that writes a JSON summary
 * of test results alongside the Playwright HTML report.
 *
 * Used programmatically inside global teardown or within test hooks
 * to capture structured evidence (screenshots, failure reasons,
 * bug IDs) that feed into the final bug report.
 */
const fs = require("fs");
const path = require("path");

const REPORT_DIR = path.resolve(__dirname, "..", "playwright-report");
const SUMMARY_FILE = path.join(REPORT_DIR, "test-summary.json");

/**
 * @typedef {Object} TestResult
 * @property {string} testName
 * @property {string} file
 * @property {"passed"|"failed"|"skipped"} status
 * @property {string} [bugId]
 * @property {string} [severity]
 * @property {string} [failureReason]
 * @property {string} [screenshotPath]
 * @property {number} durationMs
 */

/** @type {TestResult[]} */
const results = [];

/**
 * Record a single test's outcome.
 * @param {TestResult} result
 */
function recordResult(result) {
  results.push(result);
}

/**
 * Flush all recorded results to the summary JSON file.
 */
function flushSummary() {
  if (!fs.existsSync(REPORT_DIR)) {
    fs.mkdirSync(REPORT_DIR, { recursive: true });
  }

  const summary = {
    timestamp: new Date().toISOString(),
    total: results.length,
    passed: results.filter((r) => r.status === "passed").length,
    failed: results.filter((r) => r.status === "failed").length,
    skipped: results.filter((r) => r.status === "skipped").length,
    results,
  };

  fs.writeFileSync(SUMMARY_FILE, JSON.stringify(summary, null, 2));
}

/**
 * Generate a console-friendly table of results.
 * @returns {string}
 */
function formatConsoleTable() {
  const header = `${"Test".padEnd(50)} ${"Status".padEnd(10)} ${"Severity".padEnd(10)} Bug ID`;
  const divider = "-".repeat(90);
  const rows = results.map((r) =>
    `${r.testName.padEnd(50)} ${r.status.padEnd(10)} ${(r.severity || "-").padEnd(10)} ${r.bugId || "-"}`
  );
  return [divider, header, divider, ...rows, divider].join("\n");
}

module.exports = { recordResult, flushSummary, formatConsoleTable };
