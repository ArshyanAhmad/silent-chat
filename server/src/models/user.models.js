import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
   name: {
      type: String,
      required: [true, "Name is required"],
      unique: true,
      trim: true,
      lowercase: true,
      minlength: [3, "Name must be at least 3 characters"],
      maxlength: [20, "Name cannot exceed 20 characters"],
   },
   uniqueId: {
      type: String,
      required: [true, "Unique ID is required"],
      unique: true,
      index: true,
   },
   createdAt: {
      type: Date,
      default: Date.now,
   },
});

// Generate uniqueId before saving
userSchema.pre("save", async function (next) {
   if (!this.uniqueId) {
      this.uniqueId =
         Math.random().toString(36).substr(2, 8).toUpperCase() +
         Date.now().toString(36).substr(-4).toUpperCase();
   }
   next();
});

export const User = mongoose.model("User", userSchema);
