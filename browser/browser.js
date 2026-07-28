const { chromium } = require("playwright");

async function createBrowser() {
  const context = await chromium.launchPersistentContext("./browser-data", {
    headless: false,

    viewport: {
      width: 1280,
      height: 900,
    },

    slowMo: 50,
  });

  const pages = context.pages();

  const page = pages.length ? pages[0] : await context.newPage();

  return {
    context,
    page,
  };
}

module.exports = {
  createBrowser,
};
