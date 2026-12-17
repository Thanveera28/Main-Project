
const { test, expect } = require('@playwright/test');

const HomePage = require('../Pages/HomePage');
const ProductsPage = require('../Pages/ProductsPage');
const CartPage = require('../Pages/CartPage');
const CheckoutPage = require('../Pages/CheckoutPage');

test.describe('GreenKart Application Testing', () => {

    let homePage;
    let productsPage;
    let cartPage;
    let checkoutPage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await homePage.openApplication();
    });

    // TC 1: Search for a product
    test('TC_GK_001 - Search product', async ({ page }) => {
        await homePage.searchProduct('Cucumber');

        await expect(
            page.locator('.product').filter({ hasText: 'Cucumber' })
        ).toBeVisible();
    });

    // TC 2: Add one product to cart
    test('TC_GK_002 - Add one product', async ({ page }) => {
        await productsPage.addProduct('Cucumber');

        await cartPage.openCart();

        expect(await cartPage.verifyProduct('Cucumber')).toBeTruthy();
    });

    // TC 3: Add multiple products to cart
    test('TC_GK_003 - Add multiple products', async ({ page }) => {
        await productsPage.addProduct('Cucumber');
        await productsPage.addProduct('Tomato');

        await cartPage.openCart();

        expect(await cartPage.verifyProduct('Cucumber')).toBeTruthy();
        expect(await cartPage.verifyProduct('Tomato')).toBeTruthy();
    });

    // TC 4: Increase product quantity
    test('TC_GK_004 - Increase quantity', async ({ page }) => {
        await productsPage.increaseQuantity('Cucumber', 3);

        await cartPage.openCart();

        expect(await cartPage.verifyProduct('Cucumber')).toBeTruthy();
    });

    // TC 5: Remove product from cart
    test('TC_GK_005 - Remove product', async ({ page }) => {
        await productsPage.addProduct('Cucumber');

        await cartPage.openCart();
        await cartPage.removeProduct('Cucumber');

        expect(await cartPage.verifyProduct('Cucumber')).toBeFalsy();
    });

    // TC 6: Verify cart total
    test('TC_GK_006 - Verify cart total', async ({ page }) => {
        await productsPage.addProduct('Cucumber');
        await cartPage.openCart();

        const total = await cartPage.getCartTotal();

        expect(Number(total)).toBeGreaterThan(0);
    });

    // TC 7: Proceed to checkout
    test('TC_GK_007 - Proceed to checkout', async ({ page }) => {
        await productsPage.addProduct('Cucumber');

        await cartPage.openCart();
        await cartPage.proceedToCheckout();

        await expect(page).toHaveURL(/cart/);
    });

    // TC 8: Place an order

test('TC_GK_008 - Place order successfully', async ({ page }) => {

    await productsPage.addProduct('Cucumber');

    await cartPage.openCart();

    await cartPage.proceedToCheckout();

    await checkoutPage.verifyOrderSummary();

    await checkoutPage.placeOrder();

    await checkoutPage.selectCountry('India');

    await checkoutPage.acceptTerms();

    await checkoutPage.proceedToFinalOrder();

    await expect(
        page.getByText(/Thank you|order placed successfully/i)
    ).toBeVisible({ timeout: 10000 });

});
});
