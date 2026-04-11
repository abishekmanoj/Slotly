import { EventForm } from "@/components/custom/EventForm"

const NewEventPage = () => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Create Event
        </h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">
          Set up a new event type that people can book with you.
        </p>
      </div>

      <EventForm />
    </div>
  )
}

export default NewEventPage