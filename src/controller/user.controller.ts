import { Request, Response } from "express";
import { ZodError } from "zod";
import { userSchema } from "../schemas/userSchema";
import { successResponse, errorResponse } from "../utils/responseHandler";
import { User } from "../model/user.model";

export const getUsers = async(req: Request, res: Response) => {
  try{
    const users = await User.find();
    if (!users) {
      return errorResponse(res, 404, "No users found");
    }
    return successResponse(res, 200, "Users fetched successfully", users);
  }catch(error){
    if (error instanceof Error) {
      return errorResponse(res, 500, error.message);
    }
    return errorResponse(res, 500, "Internal server error");
  }
};

export const createUser = async(req: Request, res: Response) => {
  try {
    const parsedUser = userSchema.parse(req.body);
    const newUser = await User.create(parsedUser)

    return successResponse(res, 201, "User created successfully", newUser);
  } catch (error: any) {
    if (error instanceof ZodError) {
      return errorResponse(res, 400, "Validation error", error.errors);
    }
    return errorResponse(res, 500, "Internal server error", error);
  }
};
