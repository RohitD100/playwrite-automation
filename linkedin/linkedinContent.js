const logger = require("../utils/logger");

async function searchHiringPosts(page, keyword) {
  try {
    logger.info(`Searching LinkedIn posts for: ${keyword}`);

    const searchUrl = `https://www.linkedin.com/search/results/content/?keywords=${encodeURIComponent(keyword)}&origin=GLOBAL_SEARCH_HEADER&sortBy=%5B%22date_posted%22%5D`;

    await page.goto(searchUrl);

    await page.waitForTimeout(5000);

    logger.info("LinkedIn content search page opened");
  } catch (error) {
    logger.error("LinkedIn content search failed", error);

    throw error;
  }
}

module.exports = {
  searchHiringPosts,
};
