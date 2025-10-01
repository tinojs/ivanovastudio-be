import { z } from "zod";

// REGISTER schema
export const adminRegisterSchema = z.object({
  name: z.string().min(1, "Admin name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(5, "Phone is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// LOGIN schema
export const adminLoginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// UPDATE schema (all optional)
export const adminUpdateSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Invalid email").optional(),
  phone: z.string().optional(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .optional(),
});
