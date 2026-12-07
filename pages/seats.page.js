const { expect } = require("@playwright/test");

/**
 * Page Object for the arena seat map (/seats/<concert-slug>).
 *
 * Verified markup: every seat is a real radio input with an accessible name
 * such as "Seat PIT-A-4" or "Seat 108-D-2". Taken seats carry the
 * `disabled` attribute, and which seats are taken is randomised on every
 * load. The chosen seat is echoed in an <output name="picked"> element.
 */
class SeatsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.allSeats = page.getByRole("radio", { name: /^Seat / });

    // `disabled: false` asks Playwright for enabled radios only, so the
    // test never needs to know which seats are free in advance.
    this.availableSeats = page.getByRole("radio", {
      name: /^Seat /,
      disabled: false,
    });

    this.selectedSeatDisplay = page.locator('output[name="picked"]');
    this.continueButton = page.getByRole("button", { name: "Continue" });
  }

  /**
   * Pick the first seat that is currently available.
   *
   * @returns {Promise<string>} The seat identifier, e.g. "PIT-A-4".
   */
  async selectAvailableSeat() {
    // Wait for the seat map to render before counting anything.
    await expect(this.allSeats.first()).toBeVisible();

    const availableCount = await this.availableSeats.count();
    if (availableCount === 0) {
      throw new Error("No available seats were found on the seat map.");
    }

    const seat = this.availableSeats.first();
    const seatId = await seat.getAttribute("value");

    await seat.check();

    // Two checks: the radio is selected, and the page shows the same seat.
    await expect(seat).toBeChecked();
    await expect(this.selectedSeatDisplay).toHaveText(seatId);

    return seatId;
  }

  /**
   * Move on to the customer details form.
   */
  async continueToBookingDetails() {
    await this.continueButton.click();
  }
}

module.exports = { SeatsPage };
