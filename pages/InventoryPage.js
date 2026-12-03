// Page Object: Inventory / Products page
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async addProductToCart(productName) {
    // productName vd: 'Sauce Labs Backpack'
    // data-test="add-to-cart-sauce-labs-backpack" -> chuyển tên thành slug
    const slug = productName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
    await this.page.locator(`[data-test="remove-${slug}"]`).waitFor({ state: 'visible' });
  }

  async getCartCount() {
    if (await this.cartBadge.count() === 0) return 0;
    return Number(await this.cartBadge.textContent());
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async sortBy(optionValue) {
    // 'az' | 'za' | 'lohi' | 'hilo'
    await this.sortDropdown.selectOption(optionValue);
  }

  async getFirstProductName() {
    return this.page.locator('.inventory_item_name').first().textContent();
  }
}

module.exports = { InventoryPage };
