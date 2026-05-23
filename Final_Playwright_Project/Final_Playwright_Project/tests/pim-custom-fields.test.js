const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Custom Field Persistence', () => {

  const customFieldName = `Emergency Contact ${Date.now()}`; 

  test('TC_CF_01 - Create and persist custom employee field', async ({ page }) => {
    test.setTimeout(120000);
    const loginPage = new LoginPage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');
    await loginPage.login('Admin', 'admin123');        

    await expect(page.locator('.oxd-topbar-body-nav')).toBeVisible({ timeout: 15000 });
    
    await page.locator('li').filter({ hasText: 'Configuration' }).click();
    await page.getByRole('menuitem', { name: 'Custom Fields' }).click();

    await page.waitForTimeout(2000); 
    
    // Auto-Cleanup
    const isDatabaseFull = await page.getByText('All custom fields are in use').isVisible();
    if (isDatabaseFull) {
        await page.locator('.bi-trash').first().click();
        await page.getByRole('button', { name: ' Yes, Delete ' }).click();
        await expect(page.locator('.oxd-toast-content--success')).toBeVisible({ timeout: 10000 });
    }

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
    // STEP 3: Input data via "My Info" (WITH EXTENDED TIMEOUTS)
    // ----------------------------------------------------------------
    await page.getByRole('link', { name: 'My Info' }).click();
    
    // 🚀 THE FIX: Give the lagging server 35 seconds to load the page
    await expect(page.locator('h6:has-text("Personal Details")')).toBeVisible({ timeout: 35000 });

    const customFieldGroup = page.locator('.oxd-input-group').filter({ hasText: customFieldName });
    const newFieldInput = customFieldGroup.locator('input');
    
    // 🚀 THE FIX: Give the lagging server 35 seconds to load the input box
    await expect(newFieldInput).toBeVisible({ timeout: 35000 });
    await newFieldInput.fill('Sister');

    const customFieldForm = page.locator('.oxd-form').filter({ hasText: customFieldName });
    await customFieldForm.locator('button[type="submit"]').click();
    await expect(page.locator('.oxd-toast-content--success')).toBeVisible({ timeout: 10000 });

    // ----------------------------------------------------------------
    // STEP 4: Reload and Verify Data Persistence
    // ----------------------------------------------------------------
    await page.reload();
    const reloadedInput = page.locator('.oxd-input-group').filter({ hasText: customFieldName }).locator('input');
    
    // 🚀 THE FIX: Give the lagging server 35 seconds to verify after reload
    await expect(reloadedInput).toHaveValue('Sister', { timeout: 35000 });
  });
});
