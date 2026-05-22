// @ts-check
const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");
const { annotate } = require("../base/annotations");

test.describe("Element Interactability", () => {
  /** @type {HomePage} */
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test("SUMMARY: all eligible elements pass interactability check", async ({ page }, testInfo) => {
    annotate(testInfo, { severity: "critical", category: "ui" });

    const allElements = [
      { name: "Main Heading", locator: homePage.elements.mainHeading },
      { name: "More Information Link", locator: homePage.elements.moreInformationLink },
    ];

    const results = await homePage.checkInteractability(allElements);

    for (const r of results) {
      testInfo.annotations.push({
        type: "interactability",
        description: `${r.name}: ${r.interactable ? "✅ PASS" : "❌ FAIL"}`,
      });
    }

    const failures = results.filter((r) => !r.interactable);
    expect(failures, `Non-interactable elements: ${failures.map((f) => f.name).join(", ")}`).toHaveLength(0);
  });
});
