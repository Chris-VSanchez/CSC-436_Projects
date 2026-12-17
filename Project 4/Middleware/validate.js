// Check if ID is an int, not a string.
export function checkId(req, res, next)
{
  const id = Number(req.params.id);

  if( !Number.isInteger(id) || id < 1)
    return res.status(404).json({ error: `No game with ID "${req.params.id}."` });

  req.gameId = id;

  next();
}

// New games require a name, genre, developer, and playtime. Tags are optional.
export function validateGame(req, res, next)
{
  const {name, genre, developer, playtime, tags = []} = req.body ?? {};

  if( typeof name !== "string" || name.trim() === "")
    return res.status(400).json({ error: "Name must be non-empty text." });
  
  if( typeof genre !== "string" || genre.trim() === "")
    return res.status(400).json({ error: "Genre must be non-empty text." });

  if( typeof developer !== "string" || developer.trim() === "")
    return res.status(400).json({ error: "Developer must be non-empty text." });

  if( !Number.isInteger(playtime) || playtime < 0)
    return res.status(400).json({ error: "Playtime must be a non-negative whole number." });

  if( !Array.isArray(tags) || !tags.every((tag) => typeof tag === "string"))
    return res.status(400).json({ error: "Tags must be a list of words." });

  req.game = 
  {
    name: name.trim(),
    genre: genre.trim(),
    developer: developer.trim(),
    playtime, 
    tags: tags.map((tag) => tag.trim()).filter(Boolean)
  };

  next();
}

// All fields are optional for PATCH requests. If present, they must be valid.
export function validateGamePatch(req, res, next)
{
  const body = req.body ?? {};
  const allowed = ["name", "genre", "developer", "playtime", "tags"];
  const problems = [];

  const sent = Object.keys(body).filter((key) => allowed.includes(key));

  if( sent.length === 0)
    problems.push(`Send at least one of the following fields: ${allowed.join(", ")}.`);

  if( "name" in body && (typeof body.name !== "string" || !body.name.trim()))
    problems.push("Name must be non-empty text.");

  if( "genre" in body && (typeof body.genre !== "string" || !body.genre.trim()))
    problems.push("Genre must be non-empty text.");
  
  if( "developer" in body && (typeof body.developer !== "string" || !body.developer.trim()))
    problems.push("Developer must be non-empty text.");

  if( "playtime" in body && (typeof body.playtime !== "number" || body.playtime < 0))
    problems.push("Playtime must be a non-negative whole number.");

  if( "tags" in body && !Array.isArray(body.tags))
    problems.push("Tags must be a list of words.");

  if( problems.length > 0)
    return res.status(400).json({ error: "Invalid Update: ", problems });

  next();
}