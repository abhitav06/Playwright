import { test, expect } from '@playwright/test';

test('drag and drop by mouse', async ({ page }) => {

    await page.goto('https://dd-demo-tau.vercel.app/web_elements.html#24-drag-drop')

    // Approch one
    const sourceitem = await page.locator('#dragItem');
    const targetitem = await page.locator('#dropZone');

    await sourceitem.hover();
    await page.mouse.down();

    await targetitem.hover();
    await page.mouse.up();

    //await page.waitForTimeout(1500);

    //Aproch two
    //await sourceitem.dragTo(targetitem);


    const msg = await page.locator('#dragMsg');
    await expect(msg).toContainText('Dropped: Drag Me');



});