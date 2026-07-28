const logger = require("../utils/logger");


async function searchJobs(page, keyword) {

    try {

        logger.info(`Searching jobs for: ${keyword}`);


        // Open LinkedIn jobs search
        await page.goto(
            `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(keyword)}`
        );


        await page.waitForTimeout(5000);


        logger.info("Jobs page opened");


    } catch (error) {

        logger.error(
            "Job search failed",
            error
        );

        throw error;
    }

}


module.exports = {
    searchJobs
};