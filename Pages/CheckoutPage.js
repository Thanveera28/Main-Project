class CheckoutPage {
    constructor(page) {
        this.page = page;

        this.placeOrderButton = page.getByText('Place Order', {
            exact: true
        });

        this.countryDropdown = page.locator('select');

        this.agreeCheckbox = page.locator('.chkAgree');

        this.proceedButton = page.getByText('Proceed', {
            exact: true
        });
    }

    async verifyOrderSummary() {
        await this.page.locator('.products').waitFor({
            state: 'visible',
            timeout: 10000
        });
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    async selectCountry(countryName) {
        await this.countryDropdown.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.countryDropdown.selectOption({
            label: countryName
        });
    }

    async acceptTerms() {
        await this.agreeCheckbox.check();
    }

    async proceedToFinalOrder() {
        await this.proceedButton.click();
    }
}

module.exports = CheckoutPage;