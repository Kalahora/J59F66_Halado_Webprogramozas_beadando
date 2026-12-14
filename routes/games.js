const express = require('express');
const router = express.Router();

const Game = require('../models/Game');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);




// Összes játék listázása
router.get('/', async (req, res) => {
    try {
        const games = await Game.find({
        user: req.userId
        });
        res.status(200).json(games);
    } catch (error) {
        res.status(500).json({ message: 'Hiba a játékok listázásakor!' });
    }
});

// Új játék hozzáadása
router.post('/', async (req, res) => {
    try {
        const { name, platform, genre, releaseYear, status } = req.body;

        const existingGame = await Game.findOne({
        name,
        user: req.userId
        });

        if (existingGame) {
            return res.status(409).json({
                message: 'Ez a játék már szerepel a gyűjteményben!'
            });
        }

        const newGame = new Game({
        user: req.userId,
        name,
        platform,
        genre,
        releaseYear,
        status
        });

        const savedGame = await newGame.save();

        res.status(201).json(savedGame);

    } catch (error) {
        res.status(400).json({
            message: 'Hibás adatok!',
            error: error.message
        });
    }
});

// Játék módosítása
// Játék módosítása
router.put('/:id', async (req, res) => {
    try {
        const allowedFields = [
            'name',
            'platform',
            'genre',
            'releaseYear',
            'status'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const updatedGame = await Game.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.userId
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedGame) {
            return res.status(404).json({
                message: 'A játék nem található!'
            });
        }

        res.status(200).json(updatedGame);

    } catch (error) {
        res.status(500).json({
            message: 'Hiba a játék módosítása során!',
            error: error.message
        });
    }
});

// Játék törlése
router.delete('/:id', async (req, res) => {
    try {
        const deletedGame = await Game.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!deletedGame) {
            return res.status(404).json({
                message: 'A játék nem található!'
            });
        }

        res.status(200).json({
            message: 'A játék sikeresen törölve!'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Hiba a játék törlésekor!',
            error: error.message
        });
    }
});


module.exports = router;