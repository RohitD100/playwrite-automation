const logger = require("../utils/logger");

async function searchHiringPosts(client, keyword) {
  try {
    logger.info(`Searching LinkedIn posts for: ${keyword}`);

    const searchUrl = `https://www.linkedin.com/search/results/content/?keywords=${encodeURIComponent(keyword)}&origin=GLOBAL_SEARCH_HEADER&sortBy=%5B%22date_posted%22%5D`;

    await client.open(searchUrl);

    logger.info("LinkedIn content search page opened");

    return true;
  } catch (error) {
    logger.error("LinkedIn content search failed", error);

    throw error;
  }
}

module.exports = {
  searchHiringPosts,
};
