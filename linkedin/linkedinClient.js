const logger = require("../utils/logger");

class LinkedinClient {
  constructor(page) {
    this.page = page;
  }

  async open(url) {
    logger.info(`Opening LinkedIn URL: ${url}`);

    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
    });

    await this.page.waitForLoadState("networkidle").catch(() => {});
  }

  getPage() {
    return this.page;
  }
}

module.exports = LinkedinClient;
