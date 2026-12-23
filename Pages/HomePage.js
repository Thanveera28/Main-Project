
const HomePageLocators = require('../locators/HomePageLocators');

class HomePage {
    constructor(page) {
        this.page = page;
       this.searchBox = page.locator(HomePageLocators.searchBox);
    }

    async openApplication() {
        await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    }

    async searchProduct(productName) {
        await this.searchBox.fill(productName);
    }
}

module.exports = HomePage;
