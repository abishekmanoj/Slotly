import { z } from "zod"

export const eventFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Event name must be at least 3 characters")
    .max(100, "Event name must be less than 100 characters"),

  description: z
    .string()
    .trim()
    .max(200, "Description must be less than 200 characters")
    .optional()
    .or(z.literal("")),

  durationInMinutes: z
    .number()
    .int("Duration must be a whole number")
    .positive("Duration must be greater than 0"),

  isActive: z.boolean(),
})

export type EventFormInput = z.infer<typeof eventFormSchema>