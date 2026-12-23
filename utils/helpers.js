async function takeScreenshot(page, name) {
  await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
}

function randomEmail() {
  return `test${Date.now()}@gmail.com`;
}

module.exports = { takeScreenshot, randomEmail }; 