const { test, expect } = require('@playwright/test');

// Import the Page Object classes used throughout the booking journey.
const { HomePage } = require('../pages/home.page');
const { QueuePage } = require('../pages/queue.page');
const { SeatsPage } = require('../pages/seats.page');
const { BookingPage } = require('../pages/booking.page');

// Test data used to complete the customer booking form.
const customerDetails = {
fullName: 'Alex Tester',
email: 'alex.tester@example.com',
phone: '07123456789',
};

/**
* End-to-end test covering the complete concert ticket booking journey.
*/
test('User can successfully book a concert ticket', async ({ page }) => {
// Allow sufficient time for the queue and booking journey to complete.
test.setTimeout(60000);

// Initialise the Page Objects.
const homePage = new HomePage(page);
const queuePage = new QueuePage(page);
const seatsPage = new SeatsPage(page);
const bookingPage = new BookingPage(page);

// Step 1: Navigate to the homepage.
await homePage.navigateToHomePage();

// Step 2: Verify the homepage and select the first concert.
await expect(page).toHaveURL(
'https://tickets.bob-productions.dev/'
);

await homePage.selectFirstConcert();

// Step 3: Verify the queue and wait for the automatic redirect.
await queuePage.verifyQueuePageIsVisible();
await queuePage.waitForQueueToClear();

// Step 4: Select an available seat.
await seatsPage.selectAvailableSeat();
await seatsPage.continueToBookingDetails();

// Step 5: Enter customer details and submit the booking.
await bookingPage.enterCustomerDetails(customerDetails);
await bookingPage.submitBooking();

// Step 6: Retrieve and verify the booking reference.
const bookingReference = await bookingPage.getBookingReference();

expect(bookingReference).toBeTruthy();

// Output the reference for traceability.
console.log(
`Booking completed successfully. Reference: ${bookingReference}`
);
});
