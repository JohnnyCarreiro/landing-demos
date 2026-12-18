// playwright-core is not a dependency of this repo: point PW_CORE at any installed copy.
module.exports = require(process.env.PW_CORE || "playwright-core");
