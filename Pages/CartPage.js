const CartPageLocators = require('../locators/CartPageLocators');
class CartPage {
    constructor(page) {
        this.page = page;
        this.cartIcon = page.locator(CartPageLocators.cartIcon);
        this.cartItems = page.locator(CartPageLocators.cartItems);
        this.checkoutButton = page.locator(CartPageLocators.proceedBtn);
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async verifyProduct(productName) {
    const product = this.page
        .locator(CartPageLocators.cartProductName)
        .filter({ hasText: productName })
        .first();

    return await product.isVisible();
}

   async removeProduct(productName) {
    const cartItem = this.page
        .locator(CartPageLocators.cartPreviewItems)
        .filter({ hasText: productName });

      await cartItem.locator(CartPageLocators.removeButton).click();
}

    async getCartTotal() {
    const cartText = await this.page
        .locator(CartPageLocators.cartPreview)
        .innerText();

    const lines = cartText
        .split('\n')
        .map(line => line.trim());

    const amounts = lines.filter(line =>
        /^\d+$/.test(line)
    );

    if (amounts.length === 0) {
        throw new Error('Cart amount not found: ' + cartText);
    }

    return amounts[amounts.length - 1];
}

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = CartPage;
