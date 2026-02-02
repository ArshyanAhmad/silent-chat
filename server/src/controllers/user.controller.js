import bcrypt from "bcryptjs";
import { User } from "../models/user.models.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";

export const registerUser = async (req, res) => {
   try {
      const { name } = req.body;

      // Validation
      if (!name || typeof name !== "string" || !name.trim()) {
         return res.status(400).json({
            message: "Name is required and must be a non-empty string",
         });
      }

      const username = name.trim().toLowerCase();

      // Length validation
      if (username.length < 3 || username.length > 20) {
         return res.status(400).json({
            message: "Username must be 3-20 characters long",
         });
      }

      // Character validation
      if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
         return res.status(400).json({
            message:
               "Username can only contain letters, numbers, underscores, and hyphens",
         });
      }

      // Check if username already exists
      const existingUser = await User.findOne({ name: username });
      if (existingUser) {
         return res.status(409).json({
            message: "Username already taken",
         });
      }

      // **MANUAL UNIQUE TOKEN GENERATION** (collision-free)
      let uniqueId;
      let existingIdUser;

      do {
         // Generate 12-character uppercase hex token (e.g., "A1B2C3D4E5F6")
         uniqueId = crypto.randomBytes(15).toString("hex").toUpperCase();
         existingIdUser = await User.findOne({ uniqueId });
      } while (existingIdUser); // Loop until truly unique

      // Create user with BOTH name and manually generated uniqueId
      const newUser = new User({
         name: username,
         uniqueId: uniqueId, // Manually set (overrides pre-save hook)
      });
      await newUser.save();

      // Generate JWT token
      const token = jwt.sign(
         {
            userId: newUser._id,
            name: newUser.name,
            uniqueId: newUser.uniqueId,
         },
         process.env.JWT_SECRET || "your-super-secret-key",
         { expiresIn: "7d" },
      );

      console.log("✅ User registered:", username, "Unique ID:", uniqueId);

      res.status(201).json({
         message: "User registered successfully",
         name: newUser.name,
         userId: newUser._id,
         uniqueId: newUser.uniqueId, // e.g., "A1B2C3D4E5F6" for chat joining
         token: token,
      });
   } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
   }
};

// Get user by uniqueId (for chat joining)
export const getUserByUniqueId = async (req, res) => {
   try {
      const { uniqueId } = req.params;

      const user = await User.findOne({ uniqueId }).select(
         "name uniqueId createdAt",
      );

      if (!user) {
         return res.status(404).json({ message: "User not found" });
      }

      res.json({
         name: user.name,
         uniqueId: user.uniqueId,
      });
   } catch (error) {
      res.status(500).json({ message: "Server error" });
   }
};

// Get all users (for testing)
export const profile = async (req, res) => {
   try {
      const users = await User.find({}, "name createdAt");
      res.json(users);
   } catch (error) {
      res.status(500).json({ message: "Server error" });
   }
};
