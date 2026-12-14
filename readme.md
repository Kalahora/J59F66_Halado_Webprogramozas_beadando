1. npm install
2. MongoDB indítása
3. node server.js


Az alkalmazás alapértelmezett címe:

`http://localhost:3000`

User regisztráció:
- POST /api/auth/register
Példa:
{
    "username": "tesztuser",
    "password": "teszt123456"
}

User belépés:
- POST /api/auth/login

Példa:
{
    "username": "tesztuser",
    "password": "teszt123456"
}
bejelenetkezés után JWT_Token.

CRUD müvelet:
- GET /api/games
- POST /api/games
- PUT /api/games/:id
- DELETE /api/games/:id

Példa JSON POST /api/games:
{
    "name": "The Witcher 3",
    "platform": "PC",
    "genre": "RPG",
    "releaseYear": 2015,
    "status": "Not Started"
}

Engedélyezett státuszok:
- Not Started
- Playing
- Completed
- Abandoned

4. Tesztelés:
- Az API végpontok tesztelése Postman segítségével történik.