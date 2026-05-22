// @ts-check

/**
 * HomeElements — locators for the Home page.
 */
class HomeElements {
  /**
   * @param {import("@playwright/test").Page} page
   */
  constructor(page) {
    /** Main heading of the page */
    this.mainHeading = page.getByRole('heading', { level: 1 });

    /** A generic link on the home page */
    this.moreInformationLink = page.getByRole('link', { name: 'Learn more' });
  }
}

module.exports = { HomeElements };
