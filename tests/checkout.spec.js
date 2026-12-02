const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage, CheckoutPage } = require('../pages/CartPage');
const { users, products, checkoutInfo } = require('../utils/testData');

test('checkout end-to-end: login -> thêm giỏ -> checkout -> hoàn tất', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);

  await inventoryPage.addProductToCart(products.backpack);
  await inventoryPage.goToCart();
  await cartPage.goToCheckout();

  await checkoutPage.fillInfo(
    checkoutInfo.firstName,
    checkoutInfo.lastName,
    checkoutInfo.postalCode
  );
  await checkoutPage.finish();

  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
});
