import { z } from "zod"

const availabilityItemSchema = z
  .object({
    dayOfWeek: z.enum([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ]),
    isEnabled: z.boolean(),
    startTime: z.string(),
    endTime: z.string(),
  })
  .refine(
    (value) => {
      if (!value.isEnabled) return true
      return value.startTime < value.endTime
    },
    {
      message: "End time must be later than start time",
      path: ["endTime"],
    }
  )

export const scheduleFormSchema = z.object({
  timezone: z.string().min(1, "Timezone is required"),
  availability: z
    .array(availabilityItemSchema)
    .length(7, "All 7 days must be present"),
})

export type ScheduleFormInput = z.infer<typeof scheduleFormSchema>