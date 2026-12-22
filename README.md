# GreenKart Automation Testing

Automation testing project for the GreenKart e-commerce website using Playwright with JavaScript.

## Tools Used

- Playwright
- JavaScript
- Node.js
- Allure Report
- Visual Studio Code

## Test Cases

| Test Case ID | Description | Status |
| --- | --- | --- |
| TC_GK_001 | Verify GreenKart home page | Passed |
| TC_GK_002 | Verify product search | Passed |
| TC_GK_003 | Verify add to cart | Passed |
| TC_GK_004 | Verify cart items | Passed |
| TC_GK_005 | Verify checkout process | Passed |
| TC_GK_006 | Verify place order | Passed |
| TC_GK_007 | Verify country selection | Passed |
| TC_GK_008 | Verify order success message | Passed |

## How to Run

Install dependencies:

```bash
npm.cmd install
```

Install Playwright browsers:

```bash
npx.cmd playwright install
```

Run tests:

```bash
npx.cmd playwright test --project=chromium
```

## Allure Report

Generate report:

```bash
npx.cmd allure generate allure-results --clean -o allure-report
```

Open report:

```bash
npx.cmd allure open allure-report
```

## Result

- Total Tests: 8
- Passed: 8
- Failed: 0