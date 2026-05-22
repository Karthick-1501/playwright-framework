// @ts-check

/**
 * BasePage — foundation class for all Page Objects.
 *
 * Provides shared navigation, wait helpers, screenshot capture,
 * and element interactability verification used across every page.
 */
class BasePage {
  /**
   * @param {import("@playwright/test").Page} page
   */
  constructor(page) {
    /** @type {import("@playwright/test").Page} */
    this.page = page;
  }

  // --- Navigation ---

  /**
   * Navigate to a specified path.
   * @param {string} path 
   */
  async navigateTo(path) {
    await this.page.goto(path);
  }

  // --- Wait Helpers ---

  /**
   * Wait until the network is idle (no pending fetches for 500 ms).
   */
  async waitForNetworkIdle() {
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Smart wait — waits for a locator to reach the expected state.
   * @param {import("@playwright/test").Locator} locator
   * @param {"visible"|"hidden"|"attached"|"detached"} state
   * @param {number} [timeout=5000]
   */
  async waitForElement(locator, state = "visible", timeout = 5000) {
    await locator.waitFor({ state, timeout });
  }

  // --- Screenshot & Evidence ---

  /**
   * Take a named screenshot and attach it to the Playwright report.
   * @param {string} name  - descriptive slug (e.g. "after-login")
   */
  async takeScreenshot(name) {
    await this.page.screenshot({
      path: `playwright-report/screenshots/${name}.png`,
      fullPage: true,
    });
  }

  // --- Interactability Checks ---

  async isInteractable(locator) {
    try {
      const info = await locator.evaluate(el => {
        const style = window.getComputedStyle(el);
        const isHidden = style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0';
        const tagName = el.tagName.toLowerCase();
        
        if (tagName === 'option') {
          const select = el.closest('select');
          if (!select) return false;
          const selectStyle = window.getComputedStyle(select);
          const selectHidden = selectStyle.display === 'none' || selectStyle.visibility === 'hidden' || selectStyle.opacity === '0';
          return !select.disabled && !el.disabled && !selectHidden;
        }
        
        if (tagName === 'ul' || tagName === 'ol') {
          return !isHidden;
        }
        
        const rect = el.getBoundingClientRect();
        const hasSize = rect.width > 0 && rect.height > 0;
        return !isHidden && hasSize;
      });
      const enabled = await locator.isEnabled().catch(() => true);
      return info && enabled;
    } catch (e) {
      const visible = await locator.isVisible().catch(() => false);
      const enabled = await locator.isEnabled().catch(() => false);
      return visible && enabled;
    }
  }

  /**
   * Verify a list of locators are all interactable.
   * Returns an array of { name, interactable } results.
   * @param {{ name: string; locator: import("@playwright/test").Locator }[]} elements
   * @returns {Promise<{ name: string; interactable: boolean }[]>}
   */
  async checkInteractability(elements) {
    const results = [];
    for (const el of elements) {
      const interactable = await this.isInteractable(el.locator);
      results.push({ name: el.name, interactable });
    }
    return results;
  }

  // --- Session / Storage ---

  /**
   * Clear sessionStorage to reset state between tests.
   */
  async clearSessionStorage() {
    await this.page.evaluate(() => sessionStorage.clear());
  }
}

module.exports = { BasePage };
