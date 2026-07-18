import Tournament from "../models/Tournament.js";
import mongoose from "mongoose";
import Player from "../models/Player.js";
import Registration from "../models/Registration.js";
import Score from "../models/Score.js";

export const createTournament = async (req, res) => {
  try {
    const { name, maxPlayers } = req.body;

    // Validate required fields
    if (!name || maxPlayers === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name and maxPlayers are required",
      });
    }

    // Validate maxPlayers
    if (
      typeof maxPlayers !== "number" ||
      !Number.isInteger(maxPlayers) ||
      maxPlayers <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "maxPlayers must be a positive integer",
      });
    }

    const tournament = await Tournament.create({
      name,
      maxPlayers,
    });

    return res.status(201).json({
      success: true,
      message: "Tournament created successfully",
      data: tournament,
    });
  } catch (error) {
    console.error("Create tournament error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const registerPlayer = async (req, res) => {
  try {
    const { id: tournamentId } = req.params;
    const { playerId } = req.body;

    // Validate playerId is provided
    if (!playerId) {
      return res.status(400).json({
        success: false,
        message: "playerId is required",
      });
    }

    // Validate MongoDB ObjectIds
    if (
      !mongoose.Types.ObjectId.isValid(tournamentId) ||
      !mongoose.Types.ObjectId.isValid(playerId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid tournament or player ID",
      });
    }

    // Check tournament existence
    const tournament = await Tournament.findById(tournamentId);
    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    // Check player existence
    const player = await Player.findById(playerId);

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    // Check duplicate registration
    const existingRegistration = await Registration.findOne({
      tournamentId,
      playerId,
    });

    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: "Player is already registered for this tournament",
      });
    }

    // Check tournament capacity
    const registeredPlayers = await Registration.countDocuments({
      tournamentId,
    });

    if (registeredPlayers >= tournament.maxPlayers) {
      return res.status(409).json({
        success: false,
        message: "Tournament is full",
      });
    }

    // Register player
    const registration = await Registration.create({
      tournamentId,
      playerId,
    });

    return res.status(201).json({
      success: true,
      message: "Player registered successfully",
      data: registration,
    });
  } catch (error) {
    console.error("Register player error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const submitScore = async (req, res) => {
  try {
    const { id: tournamentId } = req.params;
    const { playerId, score } = req.body;

    // Validate required fields
    if (!playerId || score === undefined) {
      return res.status(400).json({
        success: false,
        message: "playerId and score are required",
      });
    }

    // Validate ObjectIds
    if (
      !mongoose.Types.ObjectId.isValid(tournamentId) ||
      !mongoose.Types.ObjectId.isValid(playerId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid tournament or player ID",
      });
    }

    // Validate score
    if (typeof score !== "number" || score < 0) {
      return res.status(400).json({
        success: false,
        message: "Score must be a non-negative number",
      });
    }

    // Check tournament
    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    // Check player
    const player = await Player.findById(playerId);

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    // Check registration
    const registration = await Registration.findOne({
      tournamentId,
      playerId,
    });

    if (!registration) {
      return res.status(403).json({
        success: false,
        message: "Player is not registered for this tournament",
      });
    }

    // Create or update score
    const savedScore = await Score.findOneAndUpdate(
      { tournamentId, playerId },
      { score },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Score submitted successfully",
      data: savedScore,
    });
  } catch (error) {
    console.error("Submit score error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const { id: tournamentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(tournamentId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid tournament ID",
      });
    }

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    const leaderboard = await Score.find({ tournamentId })
      .populate("playerId", "name country")
      .sort({ score: -1 });

    const rankedPlayers = leaderboard.map((item, index) => ({
      rank: index + 1,
      playerId: item.playerId._id,
      name: item.playerId.name,
      country: item.playerId.country,
      score: item.score,
    }));

    return res.status(200).json({
      success: true,
      leaderboard: rankedPlayers,
    });
  } catch (error) {
    console.error("Leaderboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getPlayerRank = async (req, res) => {
  try {
    const { id: tournamentId, playerId } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(tournamentId) ||
      !mongoose.Types.ObjectId.isValid(playerId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid tournament or player ID",
      });
    }

    const tournament = await Tournament.findById(tournamentId);

    if (!tournament) {
      return res.status(404).json({
        success: false,
        message: "Tournament not found",
      });
    }

    const leaderboard = await Score.find({ tournamentId })
      .sort({ score: -1 });

    const playerIndex = leaderboard.findIndex(
      (player) => player.playerId.toString() === playerId
    );

    if (playerIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Player score not found",
      });
    }

    return res.status(200).json({
      success: true,
      rank: playerIndex + 1,
      score: leaderboard[playerIndex].score,
    });

  } catch (error) {
    console.error("Player Rank Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};