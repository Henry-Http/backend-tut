import mongoose, { Schema } from "mongoose";
import { type } from "node:os";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      minLength: 3,
      maxLength: 16,
    },

    password: {
      type: String,
      required: true,
      minLength: [6, "Password must be at least 6 characters"],
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
  },

  {
    timestamps: true,
  },
);

export const User = mongoose.model("User", userSchema);
