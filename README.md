# NUAAV Offline Coding Exercise

Playwright automation project in TypeScript testing SauceDemo: https://www.saucedemo.com

## 1. Prerequisites
- Node.js v24.11.0
- NPM v11.6.1
- Install dependencies:
  ```bash
  npm install
  npx playwright install --with-deps

## 2. Running all Tests
- Run all tests

    command: npx playwright test 

- Expected output

    Playwright will execute all spec files in src/tests/, showing results per browser (Chromium, Firefox, Webkit). 
    
    Failures will include screenshots saved under test-results/. The HTML report will be stored in playwright-report/. separated report folders to avoid clash erros. 
    
    All spec files (login, products, cart, checkout, logout) loop through all user accounts.
    
    Negative cases (locked_out_user, problem_user, error_user) are explicitly tested for their expected failures.
    
    Positive cases (standard_user, performance_glitch_user) complete flows successfully

## 3. Running specific test
- Run a specific test file
    commands: 
        npx playwright test src/tests/login.spec.ts
        npx playwright test src/tests/products.spec.ts
        npx playwright test src/tests/cart.spec.ts
        npx playwright test src/tests/checkout.spec.ts
        npx playwright test src/tests/logout.spec.ts
- Run a specific test by name
    commands: 
        npx playwright test -g "problem_user checkout flow"
        npx playwright test -g "error_user checkout flow"
        npx playwright test -g "performance_glitch_user logout flow"
        npx playwright test -g "standard_user cart flow"

## 4. Viewing Reports
After a run, open the HTML report:

- using command: npx playwright show-report
- manually open: playwright-report/index.html

## 5. Decisions 

- I used Page Object Model to separate locators and actions, giving each page its own class for a better maintainability. 
- Each test starts a browser from scratch, preventing state leakage and ensuring test isolation.
- I chose specific logins for simplicity instead of using storageState.
- Given the time constraints, I focused on covering core user flows, reducing the amount of scenarios that could be included later during the cycle.
- Explicit negative tests are included. Instead of waiting for elements that never appear, negative accounts are towards their expected failures.  
