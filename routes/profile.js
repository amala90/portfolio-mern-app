
const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

// GET: list
router.get("/", async (req, res) => {
    try {
        const profiles = await Profile.find().sort({ createdDate: 1 });
        res.status(200).json(profiles);
    }
    catch (error) {
        res.status(500).json({ message: 'An error occurred.', error: error });
        console.log('Error GET list:', error);
    }
});

// GET: list
router.get("/user-profiles/:uid", async (req, res) => {
    try {
        const uid = req.params.uid;
        const profiles = await Profile.find({ userId: uid }).sort({ createdDate: 1 });
        res.status(200).json(profiles);
    }
    catch (error) {
        res.status(500).json({ message: 'An error occurred.', error: error });
        console.log('Error GET list:', error);
    }
});

// GET: by id
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        console.log('id:', id)
        const profile = await Profile.findOne({ _id: id });
        res.status(200).json(profile);
    }
    catch (error) {
        res.status(500).json({ message: 'An error occurred.', error: error });
        console.log('Error GET by id:', error);
    }
});

// POST
router.post("/", async (req, res) => {
    try {
        const profile = new Profile(req.body);
        profile.createdDate = new Date();
        const savedProfile = await profile.save();
        res.status(200).json(savedProfile);
    }
    catch (error) {
        res.status(500).json({ message: 'An error occurred.', error: error });
        console.log('Error post data:', error);
    }
});

// PUT
router.put("/:id", async (req, res) => {
    try {
        // get the id from request url params
        let id = req.params.id;
        let profile = req.body;
        profile.updatedDate = new Date();

        const updatedProfile = await Profile.findOneAndUpdate(
            { _id: id },
            { $set: profile },
            { new: true }
        );
        res.status(200).json(updatedProfile);
    }
    catch (error) {
        res.status(500).json({ message: 'An error occurred.', error: error });
        console.log('Error post data:', error);
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    // get the id from request url params
    let id = req.params.id;

    try {
        let deletedProfile = await Profile.deleteOne({ _id: id })
        res.status(200).json(deletedProfile);
    } catch (err) {
        res.json({ message: err });
        console.log('error:', err);
    }
});

module.exports = router;