const CheckoutPageLocators = require('../locators/CheckoutPageLocators');

class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.placeOrderButton = page.locator(CheckoutPageLocators.placeOrderButton);
        this.countryDropdown = page.locator(CheckoutPageLocators.countryDropdown);
        this.agreeCheckbox = page.locator(CheckoutPageLocators.agreeCheckbox);
        this.proceedButton = page.locator(CheckoutPageLocators.proceedButton);
    }

    async verifyOrderSummary() {
        await this.page.locator(CheckoutPageLocators.orderSummary).waitFor();
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }

    async selectCountry(country) {
      await this.countryDropdown.selectOption({ label: country });
    }           

    async acceptTerms() {
        await this.agreeCheckbox.click();
    }

    async proceedToFinalOrder() {
        await this.proceedButton.click();
    }

    async completeCheckout(country) {
        await this.placeOrder();
        await this.selectCountry(country);
        await this.acceptTerms();
        await this.proceedToFinalOrder();
    }
}

module.exports = CheckoutPage;