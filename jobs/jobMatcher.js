const logger = require("../utils/logger");

class JobMatcher {
  constructor(skills) {
    this.skills = skills.map((skill) => skill.toLowerCase());
  }

  matches(text) {
    const content = text.toLowerCase();

    const matchedSkills = this.skills.filter((skill) =>
      content.includes(skill),
    );

    if (matchedSkills.length > 0) {
      logger.info(`Matched skills: ${matchedSkills.join(", ")}`);

      return {
        matched: true,
        matchedSkills,
      };
    }

    return {
      matched: false,
      matchedSkills: [],
    };
  }
}

module.exports = JobMatcher;
