const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('../utils/testData');

test.describe('Login - SauceDemo', () => {
  test('login thành công với standard_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(inventoryPage.title).toHaveText('Products');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('login thất bại với locked_out_user hiện lỗi rõ ràng', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('login thất bại khi sai password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, 'wrong_password');

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('username để trống', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.login('', users.standard.password);

    await expect(loginPage.errorMessage).toContainText(
      'Username is required'
    );
  });

  test('sau khi login, tiêu đề là Products và sản phẩm đầu tiên là Backpack', async ({ page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(inventoryPage.title).toHaveText('Products');
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack');
  });
}); 
