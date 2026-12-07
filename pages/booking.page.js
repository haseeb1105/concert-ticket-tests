const { expect } = require("@playwright/test");

/**
 * Page Object for the customer details form (/details/<slug>?seat=...)
 * and the confirmation page it leads to (/book/<slug>).
 *
 * Verified behaviour:
 * - Labels are "Full name", "Email" and "Phone (optional)".
 * - Name and a valid email are required; phone is optional.
 * - Invalid data comes back with an error alert (HTTP 422) instead of
 * the confirmation page.
 * - The confirmation page has the heading "You're going! 🎉" and two
 * stats, "Seat" and "Reference". The reference has always been
 * 8 upper-case hexadecimal characters, e.g. 5EAAD8D2.
 */
class BookingPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Details form
    this.seatHeading = page.getByRole("heading", { name: /^Seat / });
    this.fullNameInput = page.getByLabel("Full name");
    this.emailInput = page.getByLabel("Email");
    this.phoneInput = page.getByLabel("Phone (optional)");
    this.bookTicketButton = page.getByRole("button", { name: "Book ticket" });
    this.errorAlert = page.locator(".alert-error");

    // Confirmation page
    this.confirmationHeading = page.getByRole("heading", {
      name: /you're going!/i,
    });
    this.confirmedSeat = this.statValue("Seat");
    this.bookingReference = this.statValue("Reference");
  }

  /**
   * The value shown under a given stat title on the confirmation page.
   *
   * @param {string} title For example "Reference".
   */
  statValue(title) {
    return this.page
      .locator(".stat", { has: this.page.getByText(title, { exact: true }) })
      .locator(".stat-value");
  }

  /**
   * Confirm the details form is for the seat we picked.
   *
   * @param {string} seatId
   */
  async verifyBookingIsForSeat(seatId) {
    await expect(this.page).toHaveURL(/\/details\//);
    await expect(this.seatHeading).toHaveText(`Seat ${seatId}`);
  }

  /**
   * @param {{ fullName: string, email: string, phone?: string }} customer
   */
  async enterCustomerDetails(customer) {
    await this.fullNameInput.fill(customer.fullName);
    await this.emailInput.fill(customer.email);

    if (customer.phone) {
      await this.phoneInput.fill(customer.phone);
    }
  }

  /**
   * Submit the form and wait for either the confirmation or an error.
   * Waiting for "one or the other" means a validation failure is reported
   * with the site's own message instead of a vague timeout.
   */
  async submitBooking() {
    await this.bookTicketButton.click();

    await expect(this.confirmationHeading.or(this.errorAlert)).toBeVisible();

    if (await this.errorAlert.isVisible()) {
      const message = (await this.errorAlert.innerText()).trim();
      throw new Error(`Booking was rejected by the site: "${message}"`);
    }
  }

  /**
   * @returns {Promise<string>} The booking reference, e.g. "5EAAD8D2".
   */
  async getBookingReference() {
    await expect(this.bookingReference).toBeVisible();
    return (await this.bookingReference.innerText()).trim();
  }
}

module.exports = { BookingPage };
