import express from "express";
import cors from "cors";
import playerRoutes from "./routes/player.routes.js";
import tournamentRoutes from "./routes/tournament.routes.js";


const app = express();

app.use(cors());
app.use(express.json());

app.use("/players", playerRoutes);
app.use("/tournaments", tournamentRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Tournament Registration & Leaderboard API is running",
  });
});

export default app;