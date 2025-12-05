# 👻 Poltergeist Haunting Tests

Real chaos testing with Playwright.

## Setup

Install Playwright browsers:
```bash
npx playwright install chromium
```

## Running Tests

### Haunt a specific URL:
```bash
TARGET_URL=https://example.com npm run haunt
```

### Run with UI mode (watch the chaos):
```bash
TARGET_URL=https://example.com npm run test:headed
```

### Interactive UI mode:
```bash
npm run test:ui
```

## What the Haunt Test Does

1. **Navigate**: Opens the target URL
2. **Chaos Monkey**: Randomly clicks ALL buttons on the page
3. **Error Detection**: Listens for console errors and page crashes
4. **Crash Detection**: Checks for 500 errors or crash indicators
5. **Evidence**: Takes a full-page screenshot (`haunt_evidence.png`)
6. **Report**: Generates JSON report (`haunt_report.json`)

## Output Files

- `tests/haunt_evidence.png` - Screenshot of the haunted page
- `tests/haunt_report.json` - Detailed test results
- `playwright-report/` - HTML test report

## Example Report

```json
{
  "url": "https://example.com",
  "timestamp": "2025-12-06T19:30:00.000Z",
  "buttonsClicked": 12,
  "errors": [
    "Console error: Uncaught TypeError",
    "Page crashed with 500 error"
  ],
  "crashed": true,
  "screenshotPath": "/path/to/haunt_evidence.png"
}
```

## Defensive Coding Features

✅ Try/catch blocks around all operations  
✅ Timeout handling for all async operations  
✅ Graceful failure if buttons disappear  
✅ Screenshot capture even on test failure  
✅ Detailed error logging  
✅ Type-safe with TypeScript interfaces
