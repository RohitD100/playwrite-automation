const logger = require("../utils/logger");

async function extractPosts(page) {
  logger.info("Extracting LinkedIn posts");

  const bodyText = await page.locator("body").innerText();

  console.log(bodyText.substring(0, 2000));

  return [];
}

module.exports = {
  extractPosts,
};
