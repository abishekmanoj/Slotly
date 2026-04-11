"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { CalendarDays, Clock3, FileText, Type } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"

import { eventFormSchema } from "@/lib/validations/events"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Switch } from "@/components/ui/switch"
import { createEvent } from "@/server/actions"

type EventFormValues = z.infer<typeof eventFormSchema>

const durationOptions = [15, 30, 45, 60, 90, 120]

export function EventForm() {
  const form = useForm<EventFormValues>({
        resolver: zodResolver(eventFormSchema),
        defaultValues: {
            name: "",
            description: "",
            durationInMinutes: 30,
            isActive: true,
        },
    })

  const onSubmit = async (values: EventFormValues) => {
    const data = await createEvent(values)

    if(data.error){
      form.setError('root', {
        message: "There was an error saving your event"
      })
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="rounded-2xl border-border/60">
        <CardHeader>
          <CardTitle className="text-xl">Event Details</CardTitle>
          <CardDescription>
            Fill in the details for your new event type.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {form.formState.errors.root && (
            <div className="text-destructive text-sm">
              {form.formState.errors.root.message}
            </div>
          )}
          <form
            id="event-form"
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8"
          >
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="event-name">Event Name</FieldLabel>

                    <InputGroup>
                      <div className="relative w-full">
                        <Type className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          {...field}
                          id="event-name"
                          value={field.value ?? ""}
                          placeholder="e.g. 30 Min Meeting"
                          className="h-11 rounded-xl pl-9"
                          aria-invalid={fieldState.invalid}
                          autoComplete="off"
                        />
                      </div>
                    </InputGroup>

                    <FieldDescription>
                      This will be visible to people booking with you.
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="event-description">
                      Description
                    </FieldLabel>

                    <InputGroup>
                      <div className="relative w-full">
                        <FileText className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <InputGroupTextarea
                          {...field}
                          id="event-description"
                          value={field.value ?? ""}
                          placeholder="Add a short description for this event"
                          rows={5}
                          className="min-h-28 resize-none rounded-xl pl-9"
                          aria-invalid={fieldState.invalid}
                        />
                      </div>

                      <InputGroupAddon align="block-end">
                        <InputGroupText className="tabular-nums">
                          {(field.value ?? "").length}/200
                        </InputGroupText>
                      </InputGroupAddon>
                    </InputGroup>

                    <FieldDescription>
                      Keep it short and clear so invitees know what this event is
                      for.
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="durationInMinutes"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Duration</FieldLabel>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {durationOptions.map((duration) => {
                        const isSelected = field.value === duration

                        return (
                          <button
                            key={duration}
                            type="button"
                            onClick={() => field.onChange(duration)}
                            className={[
                              "flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors",
                              isSelected
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border bg-background hover:bg-muted",
                            ].join(" ")}
                            aria-pressed={isSelected}
                          >
                            <Clock3 className="h-4 w-4" />
                            {duration} mins
                          </button>
                        )
                      })}
                    </div>

                    <FieldDescription>
                      Choose how long this event should last.
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="isActive"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    orientation="horizontal"
                    data-invalid={fieldState.invalid}
                    className="items-center justify-between rounded-2xl border border-border/60 bg-muted/30 p-4"
                  >
                    <div className="space-y-1">
                      <FieldLabel>Active Event</FieldLabel>
                      <FieldDescription>
                        Turn this on to make the event available for booking.
                      </FieldDescription>
                    </div>

                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      aria-invalid={fieldState.invalid}
                    />
                  </Field>
                )}
              />
            </FieldGroup>

            <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                className="rounded-xl"
                onClick={() => form.reset()}
              >
                Reset
              </Button>

              <Button type="submit" className="rounded-xl">
                Create Event
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit rounded-2xl border-border/60">
        <CardHeader>
          <CardTitle className="text-xl">Preview</CardTitle>
          <CardDescription>
            Live preview of how your event looks.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="rounded-2xl border border-border/60 bg-background p-5 shadow-sm">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <CalendarDays className="h-5 w-5" />
            </div>

            <h3 className="text-lg font-semibold">
              {form.watch("name") || "Your event name"}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              {form.watch("description") ||
                "Your event description will appear here."}
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
              <Clock3 className="h-4 w-4" />
              {form.watch("durationInMinutes")} mins
            </div>

            <div className="mt-4">
              <span
                className={[
                  "inline-flex rounded-full px-3 py-1 text-xs font-medium",
                  form.watch("isActive")
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground",
                ].join(" ")}
              >
                {form.watch("isActive") ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}