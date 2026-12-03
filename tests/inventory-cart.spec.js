const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { users, products } = require('../utils/testData');

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
});

test.describe('Giỏ hàng - SauceDemo', () => {
  test('thêm 2 sản phẩm, badge giỏ tăng lên 2', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);

    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('vào giỏ thấy đúng 2 sản phẩm vừa thêm', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);
    await inventoryPage.goToCart();

    await expect(cartPage.cartItems).toHaveCount(2);
    const names = await cartPage.getItemNames();
    expect(names).toContain(products.backpack);
    expect(names).toContain(products.bikeLight);
  });

  test('xóa 1 sản phẩm khỏi giỏ, số lượng giảm còn 1', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(products.backpack);
    await inventoryPage.addProductToCart(products.bikeLight);
    await inventoryPage.goToCart();
    await cartPage.removeProduct(products.bikeLight);

    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test('sắp xếp Z-A thì sản phẩm đầu tiên đổi khác A-Z', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('az');
    const firstAZ = await inventoryPage.getFirstProductName();

    await inventoryPage.sortBy('za');
    const firstZA = await inventoryPage.getFirstProductName();

    expect(firstAZ).not.toBe(firstZA);
  });
});
