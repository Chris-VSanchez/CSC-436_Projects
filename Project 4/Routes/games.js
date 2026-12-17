import { Router } from "express";

// From /Middleware
import { requireAuth } from "../Middleware/requireAuth.js"
import { checkId, validateGame, validateGamePatch } from "../Middleware/validate.js"

// From /Services
import { listGames, getGame, createGame, patchGame, deleteGame } from "../Services/games.js"

const router = Router();

// GET /api/games
router.get("/", async (req, res) =>
{
  res.json(await listGames());
});

// GET /api/games/{id}
router.get("/:id", checkId, async (req, res) =>
{
  const game = await getGame(req.gameId);

  if( !game)
    return res.status(404).json({ error: `No game with ID "${req.gameId}."` });

  res.json(game);
});

// POST /api/games
router.post("/", /*requireAuth,*/ validateGame, async (req, res) => 
{
  res.status(201).json(await createGame(req.game));
});

// PATCH /api/games/{id}
router.patch("/:id", checkId, validateGamePatch, async (req, res) =>
{
  const game = await patchGame(req.gameId, req.body);

  if( !game)
    return res.status(404).json({ error: `No game with ID "${req.gameId}."` });

  res.json(game);
});

// DELETE /api/games/{id}
router.delete("/:id", checkId, async (req, res) =>
{
  const deleted = await deleteGame(req.gameId);

  if( !deleted)
    return res.status(404).json({ error: `No game with ID "${req.gameId}."` });

  res.status(204).end();
});

export default router;