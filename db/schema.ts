import { boolean, index, integer, pgEnum, pgTable, text, uuid, timestamp } from "drizzle-orm/pg-core";
import { createdAt, DAYS_OF_WEEK_IN_ORDER, updatedAt } from "./helper-functions";
import { relations } from "drizzle-orm";


export const EventTable = pgTable("events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    description: text("description"),
    durationInMinutes: integer("durationInMinutes").notNull(),
    clerkUserId: text("clerkUserId").notNull(),
    isActive: boolean("isActive").notNull().default(true),
    createdAt,
    updatedAt,
  },
  (table) => [ index("clerkUserIdIndex").on(table.clerkUserId)]
);


export const ScheduleTable = pgTable("schedules", {
  id: uuid("id").primaryKey().defaultRandom(),
  timezone: text("timezone").notNull(),
  clerkUserId: text("clerkUserId").notNull().unique(),
  createdAt,
  updatedAt,
})

export const scheduleRelations = relations(ScheduleTable, ({ many }) => ({
  availabilities: many(ScheduleAvailabilityTable),
}))

export const scheduleDayOfWeekEnum = pgEnum("day", DAYS_OF_WEEK_IN_ORDER)

export const ScheduleAvailabilityTable = pgTable("scheduleAvailabilities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    scheduleId: uuid("scheduleId").notNull().references(() => ScheduleTable.id, { onDelete: "cascade" }),  
    startTime: text("startTime").notNull(),
    endTime: text("endTime").notNull(),
    dayOfWeek: scheduleDayOfWeekEnum("dayOfWeek").notNull(),
  },
  (table) => [
    index("scheduleIdIndex").on(table.scheduleId),
  ]
)


export const ScheduleAvailabilityRelations = relations(
  ScheduleAvailabilityTable,
  ({ one }) => ({
    schedule: one(ScheduleTable, {
      fields: [ScheduleAvailabilityTable.scheduleId],
      references: [ScheduleTable.id],
    }),
  })
)

export const BookingTable = pgTable(
  "bookings",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    eventId: uuid("eventId")
      .notNull()
      .references(() => EventTable.id, { onDelete: "cascade" }),

    clerkUserId: text("clerkUserId").notNull(),

    customerName: text("customerName").notNull(),
    customerEmail: text("customerEmail").notNull(),

    startTime: timestamp("startTime", { withTimezone: true }).notNull(),
    endTime: timestamp("endTime", { withTimezone: true }).notNull(),

    status: text("status").notNull().default("confirmed"),

    createdAt,
    updatedAt,
  },
  (table) => [
    index("bookingEventIdIndex").on(table.eventId),
    index("bookingClerkUserIdIndex").on(table.clerkUserId),
    index("bookingStartTimeIndex").on(table.startTime),
  ]
)

export const eventRelations = relations(EventTable, ({ many }) => ({
  bookings: many(BookingTable),
}))


export const bookingRelations = relations(BookingTable, ({ one }) => ({
  event: one(EventTable, {
    fields: [BookingTable.eventId],
    references: [EventTable.id],
  }),
}))