import { timestamp } from "drizzle-orm/pg-core"

export const createdAt = timestamp("createdAt").notNull().defaultNow()
export const updatedAt = timestamp("updatedAt").notNull().defaultNow().$onUpdate(() => new Date())
  
  export const DAYS_OF_WEEK_IN_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const
  