// Check if ID is an int, not a string.
export function checkId(req, res, next)
{
  const id = Number(req.params.id);

  if( !Number.isInteger(id) || id < 1)
    return res.status(404).json({ error: `No game with ID "${req.params.id}` });

  req.gameId = id;

  next();
}

// New games require a name, genre, developer, and playtime. Tags are optional.
export function validateGame(req, res, next)
{
  const {name, genre, developer, playtime, tags = []} = req.body ?? {};

  if( typeof name !== "string" || name.trim() === "")
    return res.status(400).json({ error: "Name is required." });
  
  if( typeof genre !== "string" || genre.trim() === "")
    return res.status(400).json({ error: "Genre is required." });

  if( typeof developer !== "string" || developer.trim() === "")
    return res.status(400).json({ error: "Name is required." });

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