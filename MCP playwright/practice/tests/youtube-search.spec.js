
import { test, expect } from '@playwright/test';

test('YouTube search and play first video', async ({ page }) => {
    // Open YouTube
    await page.goto('https://youtube.com');

    // Accept cookies if prompted (optional, may not always appear)
    const acceptBtn = page.locator('button:has-text("Accept all")');
    if (await acceptBtn.isVisible().catch(() => false)) {
        await acceptBtn.click();
    }

    // Click on the search bar
    const searchBar = page.locator("xpath=//input[@name='search_query']")
    await searchBar.click();

    // Search for "Yo Yo Honey singh music"
    await searchBar.fill('Yo Yo Honey singh music');
    await searchBar.press('Enter');

    // Wait for results to load
    await page.waitForSelector('ytd-video-renderer', { timeout: 10000 });

    // Click on the first video
    const firstVideo = page.locator('ytd-video-renderer').first();
    await firstVideo.click();

    await page.waitForTimeout(3000);
    await firstVideo.click();
    await page.waitForTimeout(10000);

    // Keep the browser open for manual inspection
    await page.pause();
});

