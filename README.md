# CSC-436_Projects
Repository for all six CSC - 436 projects for Fall 2026

## Project 1: College of Staten Island's Video Game Development Club Website:
Due: September 15th, 2026

Description:
    This project is a website for CSI's Video Game Dvelopment club. It includes information about the club,
its mission, its current leaders, and links to Discord and CSI Connect. It is also responsive to different
screen sizes and includes JavaScript interactivity.

How to Run Locally:
    1. Download or clone the repository onto your computer.
    2. Make sure the following files are located in the Project 1 folder:
        - index.html
        - about.html
        - style.css
        - script.js
        - background.svg
    3. Open the project folder in a code editor (like Visual Studio Code)
    4. Open index.html in a web browser

The Live Server extension for VSC is recommended for an easier experience!

Live Website:
    https://chris-vsanchez.netlify.app

## Project 2: A React Game by Chris Sanchez
Due: October 11th, 2026

Description:
    This project is a small Idle Game made using React. I made this game to challenge my understanding
of React fundamentals while trying to make something unique at the same time. The main gameplay loop is
to generate items while idling and to use those items to create others that require them. I plan to add
more features like money, experience, and multi-item recipes in the future.

How to Run Locally:
    1. Download or clone the repository onto your computer.
    2. Make sure the following folders and their respective files are located in the Project 2 folder:
        - src
            - Assets
            - Components
    3. Open the project folder in a code editor (like Visual Studio Code)
    4. Change directory to Project 2: cd CSC-436_Projects/"Project 2"
    5. Run the terminal command: npm run dev and follow the link to http://localhost:5173

Live Website:
    https://chris-vsanchez.netlify.app

## Project 3: Pokedex v2
Due: November 8th, 2026

Description:
    This project is my second attempt at making a website using PokeAPI, this time, with React's tools.
I wanted to improve the functionality of my original attempt and found that React would help me implement 
them with better ease than native JS would allow. This is the project I am most proud of.

How to Run Locally:
    1. Download or clone the repository onto your computer.
    2. Make sure the following folders and their respective files are located in the Project 3 folder:
        - src
            - Assets
            - Components
            - Hooks
    3. Open the project folder in a code editor (like Visual Studio Code)
    4. Change directory to Project 3: cd CSC-436_Projects/"Project 3"
    5. Run the terminal command: npm run dev and follow the link to http://localhost:5173

Live Website:
    https://chris-vsanchez.netlify.app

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