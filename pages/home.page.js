const { expect } = require('@playwright/test');

/**
* Page Object Model representing the concert website homepage.
*
* Encapsulates homepage navigation and concert selection.
*/
class HomePage {
/**
* @param {import('@playwright/test').Page} page
* Playwright browser page used to interact with the application.
*/
constructor(page) {
this.page = page;

// Locate concert selection links using their accessible role and name.
this.getTicketsLink = page.getByRole('link', {
name: /get tickets/i,
});
}

/**
* Navigate to the concert website homepage.
*/
async navigateToHomePage() {
await this.page.goto('https://tickets.bob-productions.dev/');
}

/**
* Select the first concert displayed on the homepage.
*/
async selectFirstConcert() {
await expect(this.getTicketsLink.first()).toBeVisible();
await this.getTicketsLink.first().click();
}
}

module.exports = { HomePage };
