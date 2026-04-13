import { auth } from "@clerk/nextjs/server"
import { db } from "@/db/db"
import { ScheduleForm } from "@/components/custom/ScheduleForm"

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const

const SchedulePage = async () => {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) return redirectToSignIn()

  const schedule = await db.query.ScheduleTable.findFirst({
    where: ({ clerkUserId }, { eq }) => eq(clerkUserId, userId),
    with: {
      availabilities: true,
    },
  })

  const defaultAvailability = DAYS_OF_WEEK.map((day) => {
    const existing = schedule?.availabilities.find(
      (slot) => slot.dayOfWeek === day
    )

    return {
      dayOfWeek: day,
      isEnabled: !!existing,
      startTime: existing?.startTime ?? "09:00",
      endTime: existing?.endTime ?? "17:00",
    }
  })

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Schedule
        </h1>
        <p className="text-muted-foreground">
          Manage your availability and working hours.
        </p>
      </div>

      <ScheduleForm
        initialData={{
          timezone:
            schedule?.timezone ??
            Intl.DateTimeFormat().resolvedOptions().timeZone,
          availability: defaultAvailability,
        }}
      />
    </div>
  )
}

export default SchedulePage