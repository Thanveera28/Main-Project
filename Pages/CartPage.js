
class CartPage {
    constructor(page) {
        this.page = page;
        this.cartIcon = page.locator('.cart-icon');
        this.cartItems = page.locator('.cart-items');
        this.checkoutButton = page.getByText('PROCEED TO CHECKOUT');
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async verifyProduct(productName) {
    const product = this.page
        .locator('.cart-items .product-name')
        .filter({ hasText: productName })
        .first();

    return await product.isVisible();
}

   async removeProduct(productName) {
    const cartItem = this.page
        .locator('.cart-preview .cart-items li')
        .filter({ hasText: productName });

    await cartItem.locator('.product-remove').click();
}

    async getCartTotal() {
    const cartText = await this.page
        .locator('.cart-preview')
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
