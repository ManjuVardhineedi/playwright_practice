# Playwright Automation Practice Tests

A collection of end-to-end (E2E) UI automation tests written using **Playwright** and JavaScript. This repository demonstrates core browser automation concepts including locators, assertions, form handling, dynamic elements, and AJAX waits across standard demo sites.

## 🛠️ Tech Stack
* **Framework:** [Playwright](https://playwright.dev/)
* **Language:** JavaScript / Node.js

## 📋 Test Coverage Summary

| Category | Demo Site | What is Tested |
| :--- | :--- | :--- |
| **Authentication & Locators** | SauceDemo, The Internet, Google | Valid logins, CSS selectors, built-in role/placeholder locators, input validation, and title/URL assertions. |
| **Form Controls** | DemoQA, The Internet, Test Automation Practice | Checkboxes (check/uncheck/status), radio buttons (including disabled state), dropdowns (value, label, index), text boxes, registration forms, and web tables. |
| **Dynamic Elements & AJAX** | The Internet, UI Testing Playground | Adding/deleting multiple DOM elements dynamically, waiting for AJAX-loaded content, and button text updates based on user input. |
| **E-Commerce Flows** | Automation Exercise | Product listings, viewing product details (price, availability, brand), category filtering (Women/Men), newsletter subscription, and product search with dynamic loop verification. |

## 🚀 How to Run the Tests

1. **Install dependencies:**
   ```bash
   npm install
   npx playwright install

## ⚠️ Execution Notes & Known Behavior

* **External Demo Sites & Network Stability:** All tests run against live public practice websites (`saucedemo.com`, `the-internet.herokuapp.com`, `demoqa.com`, `uitestingplayground.com`, `automationexercise.com`, `testautomationpractice.blogspot.com`, and `google.com`).
* **Parallel Worker Timeouts:** Running the default suite with 6 parallel workers across Chromium, Firefox, and WebKit simultaneously can trigger intermittent network timeouts (`page.goto` timeouts or temporary DNS resolution errors such as `ERR_NAME_NOT_RESOLVED` / `NS_ERROR_UNKNOWN_HOST`).
* **Recommended Execution:** For consistent results across all browsers, run with reduced concurrency:
  ```bash
  # Stable Chromium run
  npx playwright test --project=chromium --workers=2

  # Cross-browser run (all 3 browsers)
  npx playwright test --workers=1
