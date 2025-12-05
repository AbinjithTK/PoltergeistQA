import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

interface HauntResult {
  url: string;
  timestamp: string;
  buttonsClicked: number;
  errors: string[];
  crashed: boolean;
  screenshotPath: string;
}

/**
 * Chaos Monkey: Randomly clicks all buttons on the page
 */
async function chaosMonkeyAttack(page: Page): Promise<number> {
  try {
    const buttons = await page.locator('button, input[type="button"], input[type="submit"]').all();
    
    if (buttons.length === 0) {
      return 0;
    }

    let clickedCount = 0;

    for (const button of buttons) {
      try {
        const isVisible = await button.isVisible({ timeout: 1000 });
        const isEnabled = await button.isEnabled({ timeout: 1000 });

        if (isVisible && isEnabled) {
          await button.click({ timeout: 2000, force: true });
          clickedCount++;
          
          // Random delay between clicks (100-500ms)
          await page.waitForTimeout(Math.floor(Math.random() * 400) + 100);
        }
      } catch (err) {
        // Button might have disappeared or become unclickable - continue
        continue;
      }
    }

    return clickedCount;
  } catch (err) {
    throw new Error(`Chaos monkey attack failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }
}

/**
 * Check if page has crashed with 500 error
 */
async function detectCrash(page: Page): Promise<boolean> {
  try {
    const content = await page.content();
    const title = await page.title();
    
    // Check for common crash indicators
    const crashIndicators = [
      '500',
      'Internal Server Error',
      'Application Error',
      'Something went wrong',
      'crashed',
    ];

    const hasCrashIndicator = crashIndicators.some(
      (indicator) =>
        content.toLowerCase().includes(indicator.toLowerCase()) ||
        title.toLowerCase().includes(indicator.toLowerCase())
    );

    return hasCrashIndicator;
  } catch (err) {
    return true; // If we can't read the page, assume it crashed
  }
}

/**
 * Main haunting test
 */
test.describe('Poltergeist Haunting', () => {
  test('should haunt the target URL with chaos', async ({ page }) => {
    const targetUrl = process.env.TARGET_URL || 'https://example.com';
    const errors: string[] = [];
    let crashed = false;
    let buttonsClicked = 0;

    try {
      // Navigate to target
      console.log(`🎃 Haunting target: ${targetUrl}`);
      
      const response = await page.goto(targetUrl, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });

      if (!response) {
        throw new Error('Failed to load page - no response');
      }

      if (!response.ok()) {
        errors.push(`Initial load failed with status: ${response.status()}`);
      }

      // Listen for console errors
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(`Console error: ${msg.text()}`);
        }
      });

      // Listen for page errors
      page.on('pageerror', (err) => {
        errors.push(`Page error: ${err.message}`);
      });

      // Wait for page to be ready
      await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
        errors.push('Network did not become idle');
      });

      // Unleash chaos monkey
      console.log('👻 Unleashing chaos monkey...');
      buttonsClicked = await chaosMonkeyAttack(page);
      console.log(`⚡ Clicked ${buttonsClicked} buttons`);

      // Wait a bit for any delayed effects
      await page.waitForTimeout(2000);

      // Check for crashes
      crashed = await detectCrash(page);
      if (crashed) {
        errors.push('Page crashed with 500 error or similar');
        console.log('💀 Page crashed!');
      }

      // Take screenshot evidence
      const screenshotPath = path.join(process.cwd(), 'tests', 'haunt_evidence.png');
      await page.screenshot({
        path: screenshotPath,
        fullPage: true,
      });
      console.log(`📸 Screenshot saved: ${screenshotPath}`);

      // Generate report
      const result: HauntResult = {
        url: targetUrl,
        timestamp: new Date().toISOString(),
        buttonsClicked,
        errors,
        crashed,
        screenshotPath,
      };

      // Save report
      const reportPath = path.join(process.cwd(), 'tests', 'haunt_report.json');
      fs.writeFileSync(reportPath, JSON.stringify(result, null, 2));
      console.log(`📋 Report saved: ${reportPath}`);

      // Log summary
      console.log('\n=== HAUNTING SUMMARY ===');
      console.log(`URL: ${targetUrl}`);
      console.log(`Buttons Clicked: ${buttonsClicked}`);
      console.log(`Errors Found: ${errors.length}`);
      console.log(`Crashed: ${crashed ? 'YES' : 'NO'}`);
      
      if (errors.length > 0) {
        console.log('\nErrors:');
        errors.forEach((err, i) => console.log(`  ${i + 1}. ${err}`));
      }

      // Fail test if page crashed
      expect(crashed).toBe(false);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      errors.push(`Fatal error: ${errorMessage}`);
      console.error(`❌ Haunting failed: ${errorMessage}`);
      
      // Try to take screenshot even on failure
      try {
        const screenshotPath = path.join(process.cwd(), 'tests', 'haunt_evidence_error.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });
      } catch {
        // Screenshot failed, continue
      }
      
      throw err;
    }
  });
});
