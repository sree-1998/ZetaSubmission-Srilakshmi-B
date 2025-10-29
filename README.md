# Playwright TypeScript Test - Add Single Item to Cart

This repository contains an **end-to-end (E2E)** test suite built using **Playwright** with **TypeScript**.  
It automates login, item selection, cart management, and order placement on a demo e-commerce platform.

---

## 🧩 Test Overview

**Test Name:** `add single item to cart`  
**Framework:** [Playwright](https://playwright.dev/)  
**Language:** TypeScript  
**Purpose:** Automates an end-to-end shopping flow including login, adding an item to the cart, and placing an order.

---

## ⚙️ Prerequisites

Before running the tests, ensure the following are installed:

- [Node.js (>= 18)](https://nodejs.org/)
- npm or yarn
- Playwright (installed via npm)

---

## 📦 Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd BSTOREE2E
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install Playwright browsers**

   ```bash
   npx playwright install
   ```

4. **Set up environment variables**

   Create a file named `.env.password` in the project root and define your password variable:

   ```env
   PASSWORD=your_password_here
   ```

---

## ▶️ Running the Tests

To run all tests:

```bash
npx playwright test
```

To run only the specific spec file:

```bash
npx playwright test tests/Bstore.spec.ts
```

Run in **UI mode** for visual debugging:

```bash
npx playwright test --ui
```

---

## 🧠 Test Flow Description

### Steps Executed:

1. Navigate to the homepage (`/`).
2. Open the login form.
3. Enter credentials (username from `TestData.constants.username` and password from `.env.password`).
4. Select a product (e.g., a laptop) from a category.
5. Add the product to the shopping cart.
6. Accept the confirmation dialog.
7. Open the cart and proceed to checkout.
8. Fill in purchase details (name, country, card info, etc.).
9. Submit the order and close the confirmation modal.

---

## 🗂️ Folder Structure

```
BSTOREE2E/
│
├── .github/                      # GitHub CI/CD workflows (if configured)
│
├── APITesting-Postman/           # Postman collection for API testing
│
├── node_modules/                 # Node dependencies
│
├── playwright-report/            # HTML report output from Playwright
│
├── test-results/                 # Screenshots, traces, and logs from test runs
│
├── testlocators/                 # Locator and constants file (TestData)
│   └── locators.ts
│
├── tests/                        # Playwright test scripts
│   └── Bstore.spec.ts            # Main test script file
│
├── .env.password                 # Environment variables (contains PASSWORD)
│
├── .gitignore                    # Git ignore file
│
├── package-lock.json             # Auto-generated dependency lock file
│
├── package.json                  # Dependencies and npm scripts
│
└── playwright.config.ts          # Playwright configuration file
```

---

## 🧾 Notes

- Ensure that **TestData.locators** and **TestData.constants** are properly configured inside `testlocators/locators.ts`.
- Update timeout values or selectors depending on your environment.
- Test reports are stored automatically in `playwright-report/` after execution.

---

## 🧪 Example Test Output

Successful run output:

```
✓ add single item to cart (45s)
  1 passed (45s)
```

---

## 👨‍💻 Author

Created for automated web testing using **Playwright + TypeScript**.  
Designed to demonstrate a clean, modular E2E automation structure.
