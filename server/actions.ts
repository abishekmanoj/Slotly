"use server"

import { and, eq } from "drizzle-orm"
import { redirect } from "next/navigation"
import { auth } from "@clerk/nextjs/server"

import { db } from "@/db/db"
import { EventTable } from "@/db/schema"
import { eventFormSchema, type EventFormInput } from "@/lib/validations/events"

export async function createEvent(unsafeData: EventFormInput) {
  const { userId } = await auth()

  if (!userId) {
    return {
      error: true,
      message: "Unauthorized",
    }
  }

  const result = eventFormSchema.safeParse(unsafeData)

  if (!result.success) {
    return {
      error: true,
      message: "Invalid event data",
      fieldErrors: result.error.flatten().fieldErrors,
    }
  }

  const data = result.data

  await db.insert(EventTable).values({
    name: data.name,
    description: data.description || null,
    durationInMinutes: data.durationInMinutes,
    clerkUserId: userId,
    isActive: data.isActive,
  })

  redirect("/events")
}

export async function updateEvent(
  eventId: string,
  unsafeData: EventFormInput
) {
  const { userId } = await auth()

  if (!userId) {
    return {
      error: true,
      message: "Unauthorized",
    }
  }

  const result = eventFormSchema.safeParse(unsafeData)

  if (!result.success) {
    return {
      error: true,
      message: "Invalid event data",
      fieldErrors: result.error.flatten().fieldErrors,
    }
  }

  const data = result.data

  await db
    .update(EventTable)
    .set({
      name: data.name,
      description: data.description || null,
      durationInMinutes: data.durationInMinutes,
      isActive: data.isActive,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(EventTable.id, eventId),
        eq(EventTable.clerkUserId, userId)
      )
    )

  redirect("/events")
}

export async function deleteEvent(eventId: string) {
  const { userId } = await auth()

  if (!userId) {
    return {
      error: true,
      message: "Unauthorized",
    }
  }

  await db
    .delete(EventTable)
    .where(
      and(
        eq(EventTable.id, eventId),
        eq(EventTable.clerkUserId, userId)
      )
    )

  redirect("/events")
}