const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    firstname: String,
    lastname: String,
    address: String,
    email: String,
	password: String,
    phone: String,
    createdDate: Date,
    updatedDate: Date,
    about: String,
    userId: String,
    words: [{
        text: String
    }],
    birthday: String,
    specialities: [{
        title: String,
        description: String,
        icon: String
    }],
    facebook: String,
    twitter: String,
    projects: [{
        image: String,
        title: String,
        description: String,
        icon: String,
        github: String,
        website: String,
    }],
    educations: [{
        title: String,
        description: String,
        date: String,
        university: String
    }],
    designSkills: {
        title: String,
        percentage: Number
    },
    developmentSkills: {
        title: String,
        percentage: Number
    },
    experiences: [{
        title: String,
        description: String,
        startDate: String,
		endDate: String,
        company: String,
        location: String
    }],
});

const Profile = mongoose.model('Profiles', profileSchema);
module.exports = Profile;