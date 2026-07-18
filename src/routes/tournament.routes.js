import express from "express";
import {
  createTournament,
  registerPlayer,
  submitScore,
  getLeaderboard,
  getPlayerRank
} from "../controllers/tournament.controller.js";

const router = express.Router();

router.post("/", createTournament);
router.post("/:id/register", registerPlayer);
router.post("/:id/score", submitScore);
router.get("/:id/leaderboard", getLeaderboard);
router.get("/:id/player/:playerId", getPlayerRank);

export default router;