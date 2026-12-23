const ProductsPageLocators = require('../locators/ProductsPageLocators');

class ProductsPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator(ProductsPageLocators.products);
    }

    async addProduct(productName) {
        const product = this.products.filter({
            hasText: productName
        });
        await product.locator(ProductsPageLocators.addToCartButton).click();
    }

    async increaseQuantity(productName, quantity) {
        const product = this.products.filter({
            hasText: productName
        });

        for (let i = 1; i < quantity; i++) {
            await product.locator(ProductsPageLocators.incrementButton).click();
        }
        await product.locator(ProductsPageLocators.addToCartButton).click();
    }
}

module.exports = ProductsPage;