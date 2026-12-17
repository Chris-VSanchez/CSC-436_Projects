// HTTP methods using sample game data
import { sampleGames } from "../Data/sampleGames.js"

let games = sampleGames.map((game) => ({...game, tags: [...game.tags]}));
let nextId = games.length + 1;

export async function listGames()
{
  return games;
}

export async function getGame(id)
{
  return games.find((game) => game.id === id) ?? null;
}

export async function createGame(game)
{
  const saved = { id: nextId++, ...game };

  games.push(saved);
  return saved;
}

export async function patchGame(id, game)
{
  const selected = games.find((game) => game.id === id);

  if( !selected)
    return null;

  const {name, genre, developer, playtime, tags} = game;

  if( name !== undefined)
    selected.name = name.trim();

  if( genre !== undefined)
    selected.genre = genre.trim();

  if( developer !== undefined)
    selected.developer = developer.trim();

  if( playtime !== undefined)
    selected.playtime = playtime;
  
  if( tags !== undefined)
    selected.tags = tags.map((tag) => tag.trim()).filter(Boolean);

  return selected;
}

export async function deleteGame(id)
{
  const before = games.length;

  games = games.filter((game) => game.id !== id);
  return games.length < before;
}