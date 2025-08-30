import { z } from "zod";

export const registrationSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .trim()
    .nonempty("Username is required"),
  email: z
    .string()
    .email("Invalid email address")
    .trim()
    .nonempty("Email is required"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .trim()
    .nonempty("Password is required"),
});

export const loginSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .trim()
    .nonempty("Username is required"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .trim()
    .nonempty("Password is required"),
});