import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(1, "Customer name is required"),
  phone: z.string().min(5, "Phone number is required"),
  email: z.string().email("Invalid email"),
  description: z.string().optional(),
});
