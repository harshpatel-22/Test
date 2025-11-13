import mongoose, { Schema } from "mongoose";
import { User as UserType } from "../types/user";

const userSchema = new Schema<UserType>(
    {
      name: {
        type: String,
        required: [true, "Name is required"],
        minlength: [2, "Name must be at least 2 characters long"],
        trim: true,
      },
      email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
      },
      age: {
        type: Number,
        required: [true, "Age is required"],
        min: [0, "Age must be a positive number"],
      },
    },
    {
      timestamps: true, // optional: adds createdAt & updatedAt
    }
  );
  
  // Create model
  export const User = mongoose.model<UserType>("User", userSchema);