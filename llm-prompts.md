# LLM Prompts

This document records the prompts used to generate and refine the Playwright + TypeScript suite for SauceDemo.  
It shows how the suite was iteratively built with the help of an LLM, ensuring clarity, maintainability, and reviewer‑friendly design.

---

## 1. Initial Prompts
- *“Create a Playwright Page Object for the Login page with methods to goto, login, and assert login error.”*
- *“Generate a ProductsPage class that asserts inventory visibility.”*
- *“Add CartPage with methods to open cart, assert item in cart, and add/remove items by name.”*
- *“Build CheckoutPage with methods for startCheckout, fillCustomerInfo, reviewOrderSummary, finishCheckout, and assertConfirmation.”*
- *“Write login.spec.ts looping through all SauceDemo users.”*
- *“Write products.spec.ts looping through all users.”*
- *“Write cart.spec.ts looping through all users.”*
- *“Write checkout.spec.ts looping through all users.”*
- *“Write logout.spec.ts looping through all users.”*

---

## 2. Refinement Prompts
- *“Refactor checkout.spec.ts so error_user is a negative test: Finish button does not complete checkout.”*
- *“Update checkout.spec.ts so problem_user triggers ‘Error: Last Name is required’ after Continue.”*
- *“Refactor LogoutPage and logout.spec.ts to handle negative cases for problem_user and error_user.”*
- *“Remove unnecessary explicit waits and rely on Playwright’s auto‑waiting.”*

---

## 3. Design Principles Captured in Prompts
- **Page Object Model**: Each page has its own class with clear methods.
- **Dynamic test generation**: Specs loop through all user accounts, generating test names like `<username> checkout flow`.
- **Negative test design**: Prompts explicitly asked for error handling for `locked_out_user`, `problem_user`, and `error_user`.
- **Reviewer‑friendly**: Prompts emphasized clarity, maintainability, and explicit documentation of expected outcomes.
- **Minimal waits**: Prompts requested removal of redundant `toBeVisible({timeout})` calls to reduce flakiness.

---

## 4. Purpose of This File
This file is not a test plan or outcomes table.  
It is a document showing how the suite was created with the help of LLM prompts, so reviewers can trace the reasoning and iterative improvements.
