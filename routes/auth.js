
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Regisztráció
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: 'A felhasználónév és a jelszó kötelező!'
            });
        }

        const existingUser = await User.findOne({ username });

        if (existingUser) {
            return res.status(409).json({
                message: 'Ez a felhasználónév már foglalt!'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: 'Sikeres regisztráció!'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Hiba a regisztráció során!',
            error: error.message
        });
    }
});

// Bejelentkezés
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(401).json({
                message: 'Hibás felhasználónév vagy jelszó!'
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Hibás felhasználónév vagy jelszó!'
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: 'Sikeres bejelentkezés!',
            token
        });

    } catch (error) {
        res.status(500).json({
            message: 'Hiba a bejelentkezés során!',
            error: error.message
        });
    }
});

module.exports = router;
