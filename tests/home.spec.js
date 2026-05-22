// @ts-check
const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");
const { annotate } = require("../base/annotations");
const config = require("../config.json");

test.describe("Home Page Basic Tests", () => {
  /** @type {HomePage} */
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test("Home page displays the correct main heading", async ({ page }, testInfo) => {
    annotate(testInfo, { severity: "high", category: "functional", description: "Verify main heading text" });
    
    const text = await homePage.getHeadingText();
    expect(text).toContain(config.testData.expectedTitle);
  });

  test("More information link is present and interactable", async ({ page }, testInfo) => {
    annotate(testInfo, { severity: "medium", category: "ui", description: "Verify links on the home page" });
    
    await expect(homePage.elements.moreInformationLink).toBeVisible();
    await expect(homePage.elements.moreInformationLink).toBeEnabled();
  });
});
