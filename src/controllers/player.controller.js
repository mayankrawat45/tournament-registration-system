import Player from "../models/Player.js";

export const createPlayer = async (req, res) => {
  try {
    const { name, email, country } = req.body;

    // Validate required fields
    if (!name || !email || !country) {
      return res.status(400).json({
        success: false,
        message: "Name, email and country are required",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format"
      });
    }

    // Check if email already exists
    const existingPlayer = await Player.findOne({ email });

    if (existingPlayer) {
      return res.status(409).json({
        success: false,
        message: "Player with this email already exists",
      });
    }

    // Create player
    const player = await Player.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      country: country.trim()
    });

    return res.status(201).json({
      success: true,
      message: "Player created successfully",
      data: player,
    });
  } catch (error) {
    console.error("Create player error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};