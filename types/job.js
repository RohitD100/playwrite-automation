class Job {
    constructor({
        id,
        company = null,
        title,
        description,
        email = null,
        linkedinUrl,
        experience = null,
        skills = [],
        createdAt = new Date().toISOString()
    }) {
        this.id = id;
        this.company = company;
        this.title = title;
        this.description = description;
        this.email = email;
        this.linkedinUrl = linkedinUrl;
        this.experience = experience;
        this.skills = skills;
        this.createdAt = createdAt;
    }
}

module.exports = Job;