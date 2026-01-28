import { test, expect } from '@playwright/test';

// Shared selectors
const SITE_URL = 'https://www.swifttranslator.com/';
const INPUT_PLACEHOLDER = 'Input Your Singlish Text Here.';
const OUTPUT_BOX =
  'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap';

// -------------------- TC01 --------------------
test('TC01 - Football greeting question', async ({ page }) => {
  await page.goto(SITE_URL);

  await page.getByPlaceholder(INPUT_PLACEHOLDER)
    .fill('hello machan, kohomada football match eka?');

  const output = page.locator(OUTPUT_BOX);
  await expect(output).not.toHaveText('');

  const text = await output.innerText();

  // Relaxed assertions
  expect(text.toLowerCase()).toContain('football');
  expect(text).toMatch(/කොහොම|කොහොමඩ|kohom/i); // question intent
});

// -------------------- TC02 --------------------
test('TC02 - Asking about a Formula 1 race', async ({ page }) => {
  await page.goto(SITE_URL);

  await page.getByPlaceholder(INPUT_PLACEHOLDER)
    .fill('lewis hamiltonge race ekata mokada une?');

  const output = page.locator(OUTPUT_BOX);
  await expect(output).not.toHaveText('');

  const text = await output.innerText();

  // Relaxed assertions
  expect(text.toLowerCase()).toContain('race');
  expect(text).toMatch(/මොක|mok/i); // "what happened"
});

// -------------------- TC03 --------------------
test('TC03 - Simple daily command (Sinhala only)', async ({ page }) => {
  await page.goto(SITE_URL);

  await page.getByPlaceholder(INPUT_PLACEHOLDER)
    .fill('bath kanna yanna');

  const output = page.locator(OUTPUT_BOX);
  await expect(output).not.toHaveText('');

  const text = await output.innerText();

  // Core meaning validation (NOT exact grammar)
  expect(text).toContain('බත්');
  expect(text).toContain('කන්න');
});

