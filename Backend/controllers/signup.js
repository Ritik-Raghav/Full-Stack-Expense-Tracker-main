const User = require('../models/user');
const bcrypt = require('bcrypt');

exports.postUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        bcrypt.hash(password, 10, async (err, hash) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: 'Error hashing password' });
            }
            try {
                const newUser = await User.create({
                    username,
                    email,
                    password: hash,
                    isPremiumUser: false
                });
                res.status(201).json(newUser);
            } catch (error) {
                res.status(403).json({ message: 'Request failed with status code 403' });
                console.log(error);
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        console.log(error);
    }
};