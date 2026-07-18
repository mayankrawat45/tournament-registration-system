import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
  {
    tournamentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tournament",
      required: true,
    },

    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      required: true,
    },

    score: {
      type: Number,
      required: [true, "Score is required"],
      min: [0, "Score cannot be negative"],
    },
  },
  {
    timestamps: true,
  }
);

// A player can have only one score record per tournament
scoreSchema.index(
  { tournamentId: 1, playerId: 1 },
  { unique: true }
);

const Score = mongoose.model("Score", scoreSchema);

export default Score;