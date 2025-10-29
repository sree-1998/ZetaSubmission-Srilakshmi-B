import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import { time } from 'console';
import { TestData } from '../testlocators/locators';


test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(5000);
    
  });

    test('add single item to cart', async ({ page }) => {
        
        await page.locator(TestData.locators.loginButtonHeader).click();
        await expect(page.locator(TestData.locators.loginLabel).filter({hasText: TestData.locators.loginText})).toBeVisible();
        await page.locator(TestData.locators.loginUsername).fill(TestData.constants.username);
        await page.locator(TestData.locators.loginPassword).fill(password);
        await page.getByRole('button', {name:TestData.locators.loginText}).click();
        await expect(page.getByText("Welcome UserBstore90")).toBeVisible({timeout:10000});
        await page.getByText('Home').click();
        await expect(page.locator(TestData.locators.categories).filter({hasText:TestData.locators.categoriesText})).toBeVisible();
        await page.locator(TestData.locators.pickItem).filter({hasText: TestData.locators.iteamText1}).click();
        await page.locator(TestData.locators.laptopidentifier).filter({hasText: TestData.locators.laptopName}).click({timeout:10000});
        await page.locator(TestData.locators.laptopidentifier).click({timeout:10000});
        await expect(page.getByText(TestData.locators.laptopName)).toBeVisible();
        await page.locator(TestData.locators.addToCart).click();
        await page.on('dialog', dialog => dialog.accept());
        await page.waitForTimeout(10000);
        await page.locator(TestData.locators.cartTextButton).click();
        await page.waitForTimeout(10000);
        await page.getByRole('button', {name:TestData.locators.placeOrderText}).click();
        await page.waitForTimeout(10000);
        await expect(page.locator(TestData.locators.placeOrderDialogueBox)).toBeVisible();
        await page.locator(TestData.locators.nameInputBox).fill('Peter');
        await page.locator(TestData.locators.countryInputBox).fill('NLD');
        await page.locator(TestData.locators.cityInpuBox).fill('Amsterdam');
        await page.locator(TestData.locators.cardInputBox).fill('1234 5678 9012 3456');
        await page.locator(TestData.locators.monthInputBox).fill('December');
        await page.locator(TestData.locators.yearInputBox).fill('2024');
        await page.getByRole('button', {name: TestData.locators.purchaseTextButton}).click();
        await page.getByRole('button', {name: 'OK'}).click();
        await page.getByLabel(TestData.locators.placeOrderText).getByText(TestData.locators.closeTextButton).click();

        });


 dotenv.config();
const password: string = process.env.PASSWORD || 'Password';