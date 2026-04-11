"use server"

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