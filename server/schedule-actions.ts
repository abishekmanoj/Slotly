"use server"

import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"

import { db } from "@/db/db"
import {
  ScheduleAvailabilityTable,
  ScheduleTable,
} from "@/db/schema"
import {
  scheduleFormSchema,
  type ScheduleFormInput,
} from "@/lib/validations/schedule"

export async function saveSchedule(unsafeData: ScheduleFormInput) {
  const { userId } = await auth()

  if (!userId) {
    return {
      error: true,
      message: "Unauthorized",
    }
  }

  const result = scheduleFormSchema.safeParse(unsafeData)

  if (!result.success) {
    return {
      error: true,
      message: "Invalid schedule data",
      fieldErrors: result.error.flatten().fieldErrors,
    }
  }

  const data = result.data

  const existingSchedule = await db.query.ScheduleTable.findFirst({
    where: ({ clerkUserId }, { eq }) => eq(clerkUserId, userId),
  })

  let scheduleId = existingSchedule?.id

  if (!existingSchedule) {
    const inserted = await db
      .insert(ScheduleTable)
      .values({
        timezone: data.timezone,
        clerkUserId: userId,
      })
      .returning({ id: ScheduleTable.id })

    scheduleId = inserted[0].id
  } else {
    await db
      .update(ScheduleTable)
      .set({
        timezone: data.timezone,
        updatedAt: new Date(),
      })
      .where(eq(ScheduleTable.id, existingSchedule.id))
  }

  await db
    .delete(ScheduleAvailabilityTable)
    .where(eq(ScheduleAvailabilityTable.scheduleId, scheduleId!))

  const enabledSlots = data.availability
    .filter((item) => item.isEnabled)
    .map((item) => ({
      scheduleId: scheduleId!,
      dayOfWeek: item.dayOfWeek,
      startTime: item.startTime,
      endTime: item.endTime,
    }))

  if (enabledSlots.length > 0) {
    await db.insert(ScheduleAvailabilityTable).values(enabledSlots)
  }

  redirect("/events")
}