import Link from "next/link"
import { and, eq } from "drizzle-orm"
import { auth } from "@clerk/nextjs/server"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Pencil,
  ShieldCheck,
  FileText,
  CircleCheck,
  CircleOff,
} from "lucide-react"

import { db } from "@/db/db"
import { EventTable } from "@/db/schema"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type ViewEventPageProps = {
  params: Promise<{
    eventId: string
  }>
}

const ViewEventPage = async ({ params }: ViewEventPageProps) => {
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
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-3">
            <Button asChild variant="ghost" className="h-9 rounded-xl px-2">
              <Link href="/events">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Events
              </Link>
            </Button>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Event Details
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            View your event configuration and booking details.
          </p>
        </div>

        <Button asChild className="rounded-xl">
          <Link href={`/events/${event.id}/edit`}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit Event
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="rounded-2xl border-border/60">
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle className="text-2xl">{event.name}</CardTitle>
                <CardDescription className="mt-2">
                  This is the read-only view of your event type.
                </CardDescription>
              </div>

              <Badge
                variant={event.isActive ? "default" : "secondary"}
                className="rounded-lg"
              >
                {event.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <Clock3 className="h-4 w-4 text-muted-foreground" />
                  Duration
                </div>
                <p className="text-lg font-semibold">
                  {event.durationInMinutes} minutes
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                  Visibility
                </div>
                <p className="text-lg font-semibold">
                  {event.isActive ? "Publicly Bookable" : "Hidden / Disabled"}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border/60 p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium">
                <FileText className="h-4 w-4 text-muted-foreground" />
                Description
              </div>

              <p className="text-sm leading-7 text-muted-foreground">
                {event.description?.trim()
                  ? event.description
                  : "No description has been added for this event yet."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/60 p-4">
                <p className="text-sm text-muted-foreground">Created At</p>
                <p className="mt-1 font-medium">
                  {new Date(event.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="rounded-2xl border border-border/60 p-4">
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="mt-1 font-medium">
                  {new Date(event.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-2xl border-border/60">
            <CardHeader>
              <CardTitle className="text-xl">Preview</CardTitle>
              <CardDescription>
                How this event appears at a glance.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="rounded-2xl border border-border/60 bg-background p-5 shadow-sm">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <CalendarDays className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold">{event.name}</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {event.description?.trim()
                    ? event.description
                    : "Your event description will appear here."}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
                  <Clock3 className="h-4 w-4" />
                  {event.durationInMinutes} mins
                </div>

                <div className="mt-4">
                  <span
                    className={[
                      "inline-flex rounded-full px-3 py-1 text-xs font-medium",
                      event.isActive
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground",
                    ].join(" ")}
                  >
                    {event.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-border/60">
            <CardHeader>
              <CardTitle className="text-xl">Status</CardTitle>
              <CardDescription>
                Quick summary of this event state.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-border/60 p-3">
                {event.isActive ? (
                  <CircleCheck className="h-5 w-5 text-primary" />
                ) : (
                  <CircleOff className="h-5 w-5 text-muted-foreground" />
                )}
                <div>
                  <p className="text-sm font-medium">
                    {event.isActive ? "Event is active" : "Event is inactive"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {event.isActive
                      ? "People can book this event."
                      : "This event is currently hidden from booking."}
                  </p>
                </div>
              </div>

              <Button asChild className="w-full rounded-xl">
                <Link href={`/events/${event.id}/edit`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit This Event
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ViewEventPage