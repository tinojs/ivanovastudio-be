import { z } from "zod";

export const appointmentSchema = z.object({
  customerId: z.string().min(1, "Customer name is required"),

  date: z.coerce.date().refine((d) => d >= new Date(), {
    message: "Appointment date must be today or in the future",
  }),

  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Time must be in HH:mm format"),

  description: z.string().optional(),
});
