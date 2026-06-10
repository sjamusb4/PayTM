import { z } from "zod";

export const loginUserSchema = z.object({
  username: z
    .string({ required_error: "Username is required" })
    .min(3, "Username must be at least 3 characters long")
    .trim(),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters long"),
});

export const registerUserSchema = z.object({
  firstname: z.string({ required_error: "Fistname is requires" }).min(3).trim(),
  lastname: z.string({ required_error: "Lasname is requires" }).min(3).trim(),
  username: z
    .string({ required_error: "Username is required" })
    .min(3, "Username must be at least 3 characters long")
    .trim(),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters long"),
});

export const updateUserSchema = z.object({
  firstname: z.string({ required_error: "Fistname is requires" }).min(3).trim(),
  lastname: z.string({ required_error: "Lasname is requires" }).min(3).trim(),
  username: z
    .string({ required_error: "Username is required" })
    .min(3, "Username must be at least 3 characters long")
    .trim(),
  password: z
    .string({ required_error: "Password is required" })
    .min(6, "Password must be at least 6 characters long"),
});
