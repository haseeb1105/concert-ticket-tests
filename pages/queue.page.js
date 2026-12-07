const { expect } = require("@playwright/test");

// The queue starts at a random position and normally clears in about
// 10 seconds. 30 seconds gives generous headroom on a slow network
// without letting a genuinely stuck queue hang the run.
const QUEUE_TIMEOUT_MS = 30_000;

/**
 * Page Object for the waiting queue (/queue/<concert-slug>).
 *
 * Verified behaviour: the page polls the server once a second (htmx).
 * When the position clears, the server replies with an `HX-Redirect`
 * header and the browser navigates to /seats/<concert-slug>.
 */
class QueuePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.queueHeading = page.getByRole("heading", {
      name: /you're in the queue/i,
    });
  }

  /**
   * Confirm we have actually joined the queue for the chosen concert.
   *
   * @param {string} concertName Band name picked on the homepage.
   */
  async verifyInQueueFor(concertName) {
    await expect(this.page).toHaveURL(/\/queue\//);
    await expect(this.queueHeading).toBeVisible();
    await expect(
      this.page.getByRole("heading", { name: concertName }),
    ).toBeVisible();
  }

  /**
   * Wait for the automatic redirect to the seat map.
   *
   * No fixed sleep: `toHaveURL` keeps re-checking the URL and passes the
   * moment the redirect happens, so a short queue finishes quickly and a
   * long one still has time.
   */
  async waitForQueueToClear() {
    await expect(this.page).toHaveURL(/\/seats\//, {
      timeout: QUEUE_TIMEOUT_MS,
    });
  }
}

module.exports = { QueuePage };
