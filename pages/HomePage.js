// @ts-check
const { BasePage } = require("../base/BasePage");
const { HomeElements } = require("../elements/HomeElements");

/**
 * HomePage — actions for the Home page.
 */
class HomePage extends BasePage {
  /**
   * @param {import("@playwright/test").Page} page
   */
  constructor(page) {
    super(page);
    this.elements = new HomeElements(page);
  }

  // --- Actions ---

  /**
   * Navigate to the home page root.
   */
  async navigate() {
    await this.navigateTo("/");
    await this.elements.mainHeading.waitFor({ state: "visible" });
  }

  /**
   * Get the text of the main heading.
   * @returns {Promise<string|null>}
   */
  async getHeadingText() {
    return await this.elements.mainHeading.textContent();
  }
}

module.exports = { HomePage };
