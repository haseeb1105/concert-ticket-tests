Concert Ticket Booking – End-to-End Automation
Project Overview
This project automates an end-to-end concert ticket booking journey using Playwright and JavaScript.

The objective is to verify that a user can navigate through the concert booking process, select an available seat, enter customer details, and receive a booking confirmation.

Technology Stack
JavaScript

Playwright Test

Node.js

Chromium

Visual Studio Code

Project Structure
concert-ticket-tests/
-pages/
── home.page.js
── queue.page.js
── seats.page.js
 └── booking.page.js
── tests/
 └── concert.booking.spec.js
── playwright.config.js
── package.json
── package-lock.json
── .gitignore
└── README.md
Automated Test Scenario
The test covers the following booking journey:

Navigate to the concert website.

Select a concert.

Verify the queue page and wait for the queue to clear.

Select an available seat.

Enter customer details.

Submit the booking.

Verify the booking confirmation and retrieve the booking reference.

Design Approach
I used the Page Object Model (POM) to separate page-specific locators and actions from the main test.

This approach helps keep the test readable, maintainable and easier to extend.

The test also uses Playwright's locator and assertion APIs to interact with the application and verify expected behaviour.

Seat selection is designed to find an available seat dynamically rather than relying on a specific seat being available.

Installation and Execution
Prerequisites
Node.js

npm

Install dependencies
npm install
Install Playwright Chromium
npx playwright install chromium
Run the tests
npm test
Run the tests with a visible browser
npm run test:headed
AI Usage and Reflection
AI tools were used as a support resource during development, particularly for:

Understanding Playwright setup and project configuration.

Discussing Page Object Model structure and test organisation.

Reviewing locator strategies, assertions and asynchronous behaviour.

Improving code readability, comments and documentation.

Suggestions reviewed and adapted:

I reviewed suggested locator strategies and considered whether they were appropriate for the application's actual elements.

I considered how to handle dynamic seat availability rather than hardcoding a seat.

I treated suggested selectors and page behaviour as provisional until they could be checked against the application.

I did not want to rely on generated code without understanding what it does.

My own contribution:

I made the technology choice, organised the project, reviewed the proposed test structure, and worked through the implementation and debugging process. I aim to understand and explain the purpose of each page object, locator, assertion and test step.

I will update this section to accurately reflect any additional AI assistance, changes, corrections or suggestions I accept or reject during final testing.

Future Improvements
Given more time, I would consider:

Adding further positive and negative test scenarios.

Improving test data management.

Adding cross-browser coverage.

Introducing BDD with Gherkin and Cucumber where it would add value.

Improving reporting and CI integration.

Notes
This is an exercise project created to demonstrate an end-to-end automated booking journey using Playwright.

