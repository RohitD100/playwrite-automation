require("dotenv").config();
const { createBrowser } = require("./browser/browser");
const { login } = require("./linkedin/linkedinLogin");


(async()=>{

    const {
        browser,
        page
    } = await createBrowser();

    await login(page);

})();