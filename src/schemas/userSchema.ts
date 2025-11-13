import mongoose from "mongoose";
import { z } from "zod";

export const userSchema = z.object({
  _id: z.custom<mongoose.Types.ObjectId>().optional(),
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Invalid email format"),
  age: z.number().min(0, "Age must be a positive number"),
});

export type UserSchema = z.infer<typeof userSchema>;