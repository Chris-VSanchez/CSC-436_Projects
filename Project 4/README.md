## Project 4: Game Library API 
Due: November 24th, 2026

Description:
    This project is an Express REST API that reads data hosted on Supabase. The data it receives is
the game information and gameplay statistics of the games I have played. It can also run locally with
sample data if not connected to a database or Vercel.

How to Run Locally:
    1. Download or clone the repository onto your computer.
    2. Make sure the following folders and their respective files are located in the Project 4 folder:
        - Config
            - env.js
        - Data
            - sampleGames.js
            -supabase.js
        - Middleware
            - errors.js
            - logger.js
            - validate.js
        - Routes
            - games.js
        - Services
            - games.js
            - sampleGames.js
            - supabaseGames.js
        - app.js
        - server.js
        
    3. Open the project folder in a code editor (like Visual Studio Code)
    4. Change directory to Project 4: cd CSC-436_Projects/"Project 4"
    5. Run the terminal command: npm run dev and follow the link to http://localhost:3000

Live Website:
    https://p4-game-library.vercel.app

Routes:
BaseUrl: http://localhost:3000 (Local) or https://p4-game-library.vercel.app (Live)
    - BaseUrl: returns all endpoints
    - BaseUrl/api/health: returns information on where the data is stored and where the API is running from
    - BaseUrl/api/games: returs all the data from the database
    - BASEUrl/api/games/id: returns a single game by id

HTTP Methods:
    - GET from /api/games or from /api/games/id
        - Fetches all data from the database or by Id

    - POST to /api/games
        - Add a new item to the databse
        - Must be of the body:
        {
            "name": string          (Cannot be null)
            "genre": string         (Cannot be null)
            "developer": string     (Cannot be null)
            "playtime": int         (Must be > -1)       
            "tags": [string, ...]   (Can be empty)
        }

    - PATCH to /api/games/id
        - Update any property of existing items
        - Any property can be updated as long as they are valid
        {
            "tags": []
        }

    - DELETE from /api/games/id
        - Delete an item from the database by Id