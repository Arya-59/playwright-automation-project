const { test, expect } = require('@playwright/test');



test.describe('Custom Field Persistence', () => {



  const customFieldName = `Emergency Contact ${Date.now()}`;



  test('TC_CF_01 - Create and persist custom employee field', async ({ page }) => {

    test.setTimeout(120000);



    // ----------------------------------------------------------------

    // STEP 1: Navigate safely via UI

    // ----------------------------------------------------------------

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    await expect(page.locator('.oxd-topbar-body-nav')).toBeVisible({ timeout: 15000 });

   

    await page.locator('li').filter({ hasText: 'Configuration' }).click();

    await page.getByRole('menuitem', { name: 'Custom Fields' }).click();



    // 🚀 THE SENIOR FIX: Auto-Cleanup for Shared Environments

    // Give the table a second to load the records

    await page.waitForTimeout(2000);

   

    // Check if we hit the 10-record limit

    const isDatabaseFull = await page.getByText('All custom fields are in use').isVisible();

    if (isDatabaseFull) {

        console.log('Database full! Auto-deleting a record to make room...');

        // Click the first trash can icon

        await page.locator('.bi-trash').first().click();

        // Confirm deletion

        await page.getByRole('button', { name: ' Yes, Delete ' }).click();

        // Wait for the success toast so the UI resets

        await expect(page.locator('.oxd-toast-content--success')).toBeVisible({ timeout: 10000 });

    }



    // Now the Add button is guaranteed to be there!

    const addButton = page.getByRole('button', { name: ' Add ' });

    await expect(addButton).toBeVisible({ timeout: 10000 });

    await addButton.click();



    // ----------------------------------------------------------------

    // STEP 2: Create the Custom Field

    // ----------------------------------------------------------------

    await page.locator('label:has-text("Field Name")').locator('../following-sibling::div//input').fill(customFieldName);

    await page.locator('label:has-text("Screen")').locator('../following-sibling::div//div[@class="oxd-select-wrapper"]').click();

    await page.getByRole('option', { name: 'Personal Details' }).click();

    await page.locator('label:has-text("Type")').locator('../following-sibling::div//div[@class="oxd-select-wrapper"]').click();

    await page.getByRole('option', { name: 'Text or Number' }).click();

    await page.getByRole('button', { name: ' Save ' }).click();

    await expect(page.locator('.oxd-toast-content--success')).toBeVisible({ timeout: 10000 });



    // ----------------------------------------------------------------

    // STEP 3: Input data via "My Info"

    // ----------------------------------------------------------------

    await page.getByRole('link', { name: 'My Info' }).click();

    await expect(page.locator('h6:has-text("Personal Details")')).toBeVisible({ timeout: 15000 });



    const customFieldGroup = page.locator('.oxd-input-group').filter({ hasText: customFieldName });

    const newFieldInput = customFieldGroup.locator('input');

    await expect(newFieldInput).toBeVisible({ timeout: 15000 });

    await newFieldInput.fill('Sister');



    const customFieldForm = page.locator('.oxd-form').filter({ hasText: customFieldName });

    await customFieldForm.locator('button[type="submit"]').click();

    await expect(page.locator('.oxd-toast-content--success')).toBeVisible({ timeout: 10000 });



    // ----------------------------------------------------------------

    // STEP 4: Reload and Verify Data Persistence

    // ----------------------------------------------------------------

    await page.reload();

    const reloadedInput = page.locator('.oxd-input-group').filter({ hasText: customFieldName }).locator('input');

    await expect(reloadedInput).toHaveValue('Sister', { timeout: 15000 });

  });

});