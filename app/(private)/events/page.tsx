import Link from "next/link"
import { CalendarDays, Clock3, Plus, ToggleLeft, ToggleRight } from "lucide-react"
import { auth } from "@clerk/nextjs/server"

import { db } from "@/db/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/custom/CopyButton"
export * from "../../../db/schema"

// Dummy data
// const events = [
//   {
//     id: "1",
//     name: "30 Min Meeting",
//     description: "Quick sync call to discuss updates and blockers.",
//     durationInMinutes: 30,
//     isActive: true,
//   },
//   {
//     id: "2",
//     name: "1 Hour Consultation",
//     description: "Deep dive consultation session for your project.",
//     durationInMinutes: 60,
//     isActive: true,
//   },
//   {
//     id: "3",
//     name: "Product Demo",
//     description: "Walkthrough of the product and features.",
//     durationInMinutes: 45,
//     isActive: false,
//   },
//   {
//     id: "4",
//     name: "Technical Interview",
//     description: "Coding + system design interview session.",
//     durationInMinutes: 90,
//     isActive: true,
//   },
//   {
//     id: "5",
//     name: "Coffee Chat ☕",
//     description: "Casual networking and career discussion.",
//     durationInMinutes: 20,
//     isActive: false,
//   },
// ]

const EventsPage = async () => {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) return redirectToSignIn()
  
  

  const events = await db.query.EventTable.findMany({
    where: ({ clerkUserId }, { eq }) => eq(clerkUserId, userId),
    orderBy: ({ createdAt }, { desc }) => desc(createdAt),
  })

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Events</h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Manage your event types and create booking links for your clients.
          </p>
        </div>

        <Button asChild className="rounded-xl">
          <Link href="/events/new">
            <Plus className="mr-2 h-4 w-4" />
            New Event
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        {events.length === 0 ? (
          <Card className="rounded-2xl border-dashed">
            <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <CalendarDays className="h-7 w-7" />
              </div>

              <h2 className="text-xl font-semibold">No events yet</h2>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Create your first event type to let people book time with you.
                You can set duration, description, and availability later.
              </p>

              <Button asChild className="mt-6 rounded-xl">
                <Link href="/events/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Event
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {events.length} event{events.length > 1 ? "s" : ""} created
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {events.map((event) => (
                <Card
                  key={event.id}
                  className="rounded-2xl border border-border/60 transition-shadow hover:shadow-md"
                >
                  <CardHeader className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <CardTitle className="truncate text-lg">{event.name}</CardTitle>
                        <CardDescription className="mt-1 line-clamp-2 min-h-10">
                          {event.description || "No description added for this event."}
                        </CardDescription>
                      </div>

                      <Badge
                        variant={event.isActive ? "default" : "secondary"}
                        className="shrink-0 rounded-lg"
                      >
                        {event.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-5">
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <div className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                        <Clock3 className="h-4 w-4" />
                        <span>{event.durationInMinutes} mins</span>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
                        {event.isActive ? (
                          <ToggleRight className="h-4 w-4 text-primary" />
                        ) : (
                          <ToggleLeft className="h-4 w-4" />
                        )}
                        <span>{event.isActive ? "Public" : "Hidden"}</span>
                      </div>
                    </div>

                    <div className="flex-col space-y-2">
                      <Button asChild variant="outline" className="w-full rounded-xl">
                        <Link href={`/events/${event.id}`}>View</Link>
                      </Button>

                      <Button asChild className="w-full rounded-xl">
                        <Link href={`/events/${event.id}/edit`}>Edit</Link>
                      </Button>

                      <CopyButton url={`${process.env.NEXT_PUBLIC_APP_URL}/book/${event.clerkUserId}/${event.id}`} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default EventsPage