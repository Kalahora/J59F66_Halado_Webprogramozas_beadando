const express = require('express');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// JSON formátumú kérések feldolgozása
app.use(express.json());

// Game route bekötése
app.use('/api/games', require('./routes/games'));

// Auth route bekötése
app.use('/api/auth', require('./routes/auth'));

// Teszt végpont
app.get('/', (req, res) => {
    res.send('Game Collection API működik!');
});

// Szerver indítása az adatbázis-kapcsolat után
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Szerver elindult: http://localhost:${PORT}`);
    });
};

startServer();