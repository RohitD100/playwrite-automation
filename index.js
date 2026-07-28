require("dotenv").config();
const { createBrowser } = require("./browser/browser");
const { login } = require("./linkedin/linkedinLogin");
const { searchHiringPosts } = require("./linkedin/linkedinContent");

(async () => {
  const { browser, page } = await createBrowser();

  await login(page);

  await searchHiringPosts(page, "Node.js Developer");
})();
