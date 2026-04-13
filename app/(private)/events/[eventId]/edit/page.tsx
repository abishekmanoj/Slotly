import { eq, and } from "drizzle-orm"
import { notFound } from "next/navigation"
import { auth } from "@clerk/nextjs/server"

import { db } from "@/db/db"
import { EventTable } from "@/db/schema"
import { EventForm } from "@/components/custom/EventForm"

type EditEventPageProps = {
  params: Promise<{
    eventId: string
  }>
}

const EditEventPage = async ({ params }: EditEventPageProps) => {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) return redirectToSignIn()

  const { eventId } = await params

  const event = await db.query.EventTable.findFirst({
    where: and(
      eq(EventTable.id, eventId),
      eq(EventTable.clerkUserId, userId)
    ),
  })

  if (!event) return notFound()

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Edit Event
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Update your event details and availability settings.
        </p>
      </div>

      <EventForm
        mode="edit"
        initialData={{
          id: event.id,
          name: event.name,
          description: event.description ?? "",
          durationInMinutes: event.durationInMinutes,
          isActive: event.isActive,
        }}
      />
    </div>
  )
}

export default EditEventPage