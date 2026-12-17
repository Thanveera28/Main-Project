
class ProductsPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator('.products .product');
    }

    async addProduct(productName) {
        const product = this.products.filter({
            hasText: productName
        });

        await product.locator('button').click();
    }

    async increaseQuantity(productName, quantity) {
        const product = this.products.filter({
            hasText: productName
        });

        for (let i = 1; i < quantity; i++) {
            await product.locator('.increment').click();
        }

        await product.locator('button').click();
    }
}

module.exports = ProductsPage;
