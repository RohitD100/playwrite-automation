require("dotenv").config();

const { createBrowser } = require("./browser/browser");

const { login } = require("./linkedin/linkedinLogin");

const LinkedinClient = require("./linkedin/linkedinClient");

const { searchHiringPosts } = require("./linkedin/linkedinContent");

const { extractPosts } = require("./linkedin/linkedinContentExtractor");

const JobMatcher = require("./jobs/jobMatcher");

(async () => {
  const { context, page } = await createBrowser();

  await login(page);

  const linkedinClient = new LinkedinClient(page);

  await searchHiringPosts(linkedinClient, "Node.js Developer");

  const posts = await extractPosts(page);

  const matcher = new JobMatcher([
    "node.js",
    "node",
    "express",
    "mongodb",
    "typescript",
  ]);

  const matchedPosts = posts.filter((post) => {
    const result = matcher.matches(post.text);

    return result.matched;
  });

  console.log("Matching posts:", matchedPosts);
})();
