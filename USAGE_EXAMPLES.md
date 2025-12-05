# 🎃 Usage Examples

## Frontend Dashboard

### Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` and:
1. Enter a target URL (e.g., `https://example.com`)
2. Click "Summon Chaos" button
3. Watch the ghost animation
4. View the stability report with score and test results

## Chaos Testing Script

### Basic Haunting
```bash
# Install Playwright browsers (one-time setup)
npx playwright install chromium

# Haunt a website
TARGET_URL=https://example.com npm run haunt
```

### What Happens:
1. Opens the target URL in a browser
2. Finds all buttons on the page
3. Randomly clicks each button with delays
4. Monitors for console errors and crashes
5. Takes a screenshot (`tests/haunt_evidence.png`)
6. Generates a JSON report (`tests/haunt_report.json`)

### Watch the Chaos (Headed Mode)
```bash
TARGET_URL=https://example.com npm run test:headed
```

### Interactive UI Mode
```bash
npm run test:ui
```

## Example Test Output

```
🎃 Haunting target: https://example.com
👻 Unleashing chaos monkey...
⚡ Clicked 8 buttons
📸 Screenshot saved: /path/to/tests/haunt_evidence.png
📋 Report saved: /path/to/tests/haunt_report.json

=== HAUNTING SUMMARY ===
URL: https://example.com
Buttons Clicked: 8
Errors Found: 2
Crashed: NO

Errors:
  1. Console error: Uncaught TypeError: Cannot read property 'x' of undefined
  2. Network did not become idle
```

## Integration with CI/CD

Add to your GitHub Actions:

```yaml
- name: Install Playwright
  run: npx playwright install chromium

- name: Run Chaos Tests
  run: TARGET_URL=${{ secrets.STAGING_URL }} npm run haunt
  
- name: Upload Evidence
  uses: actions/upload-artifact@v3
  with:
    name: haunt-evidence
    path: tests/haunt_evidence.png
```

## Defensive Coding in Action

The test script handles:
- ✅ Buttons that disappear mid-click
- ✅ Network timeouts
- ✅ Page navigation during clicks
- ✅ Disabled or hidden buttons
- ✅ Console errors and exceptions
- ✅ Screenshot capture even on failure
