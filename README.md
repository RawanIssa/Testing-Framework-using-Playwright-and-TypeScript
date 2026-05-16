# Testing Framework using Playwright and TypeScript

## Project Overview

This project is an automated testing framework built using:

- Playwright
- TypeScript
- Page Object Model (POM)

The framework tests the following features of:

https://practicesoftwaretesting.com/

---

# Features Tested

- User Registration
- Login Feature
- Add Product to Cart
- Remove Product from Cart
- Product Sorting
  - Sort A-Z
  - Sort Price High to Low

---

# Technologies Used

- Playwright
- TypeScript
- Node.js
- dotenv

---

# Framework Concepts Used

- Page Object Model (POM)
- Hooks (`beforeEach`)
- Grouping using `describe`
- Environment Variables using `.env`
- Multi-browser Testing
  - Chromium
  - Firefox
- Separate Test Files for Each Feature

---
# Browsers Tested

- Chromium
- Firefox

---

# AI Assistance

GitHub Copilot was used to assist with:
- Generating boilerplate code
- Suggesting Playwright locators
- Improving test structure and productivity

All code was reviewed, edited, and tested manually.

---

# Author

Rawan Issa
---
# Project Structure

```bash
playwright-toolshop
│
├── pages
│   ├── loginPage.ts
│   ├── registerPage.ts
│   ├── homePage.ts
│   └── cartPage.ts
│
├── tests
│   ├── login.spec.ts
│   ├── register.spec.ts
│   ├── cart.spec.ts
│   └── sort.spec.ts
│
├── utils
│   └── testData.ts
│
├── .env
├── playwright.config.ts
├── package.json
└── README.md