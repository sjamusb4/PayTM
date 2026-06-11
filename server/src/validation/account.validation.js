import { z } from "zod";

export const accountSchema = z.object({
  toUserId: z
    .string({ required_error: "toUserId is required" })
    .trim()
    .regex(/^[0-9a-fA-F]{24}$/, {
      message: "toUserId must be a valid 24-character hex ID",
    }),

  amount: z
    .number({ required_error: "Amount is required" })
    .positive({ message: "Amount must be a positive number" })
    .int({ message: "Amount must be an integer" }),
});
