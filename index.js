require("dotenv").config();

const { createBrowser } = require("./browser/browser");

const { login } = require("./linkedin/linkedinLogin");

const LinkedinClient = require("./linkedin/linkedinClient");

const { searchHiringPosts } = require("./linkedin/linkedinContent");

(async () => {
  const { context, page } = await createBrowser();

  await login(page);

  const linkedinClient = new LinkedinClient(page);

  await searchHiringPosts(linkedinClient, "Node.js Developer");
})();
