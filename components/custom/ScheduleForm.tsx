"use client"

import { useTransition } from "react"
import { useForm, Controller, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Clock3, Globe2, Loader2 } from "lucide-react"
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
import { Switch } from "@/components/ui/switch"
import { saveSchedule } from "@/server/schedule-actions"
import { scheduleFormSchema, type ScheduleFormInput } from "@/lib/validations/schedule"
 

type ScheduleFormProps = {
  initialData: ScheduleFormInput
}

const timezoneOptions = Intl.supportedValuesOf("timeZone")

export function ScheduleForm({ initialData }: ScheduleFormProps) {
  const [isPending, startTransition] = useTransition()

  const form = useForm<ScheduleFormInput>({
    resolver: zodResolver(scheduleFormSchema),
    defaultValues: initialData,
  })

  const availability = useWatch({
    control: form.control,
    name: "availability",
  })

  const onSubmit = (values: ScheduleFormInput) => {
    startTransition(async () => {
      await saveSchedule(values)
    })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="rounded-2xl border-border/60">
        <CardHeader>
          <CardTitle className="text-xl">Weekly Schedule</CardTitle>
          <CardDescription>
            Choose your timezone and set the hours you are available each day.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FieldGroup>
              <Controller
                name="timezone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="timezone">Timezone</FieldLabel>

                    <div className="relative">
                      <Globe2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <select
                        id="timezone"
                        value={field.value}
                        onChange={field.onChange}
                        className="flex h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        aria-invalid={fieldState.invalid}
                      >
                        {timezoneOptions.map((timezone) => (
                          <option key={timezone} value={timezone}>
                            {timezone}
                          </option>
                        ))}
                      </select>
                    </div>

                    <FieldDescription>
                      Your bookings will be shown in this timezone by default.
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold">Working Hours</h3>
                <p className="text-sm text-muted-foreground">
                  Enable only the days you want people to book.
                </p>
              </div>

              <div className="space-y-3">
                {availability.map((day, index) => (
                  <div
                    key={day.dayOfWeek}
                    className="rounded-2xl border border-border/60 p-4"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex items-center justify-between gap-4 lg:min-w-45">
                        <div>
                          <p className="font-medium">{day.dayOfWeek}</p>
                          <p className="text-sm text-muted-foreground">
                            {day.isEnabled ? "Available" : "Unavailable"}
                          </p>
                        </div>

                        <Controller
                          name={`availability.${index}.isEnabled`}
                          control={form.control}
                          render={({ field }) => (
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:min-w-[320px]">
                        <Controller
                          name={`availability.${index}.startTime`}
                          control={form.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel>Start</FieldLabel>
                              <div className="relative">
                                <Clock3 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                  type="time"
                                  {...field}
                                  disabled={!availability[index]?.isEnabled}
                                  className="h-11 rounded-xl pl-9"
                                  aria-invalid={fieldState.invalid}
                                />
                              </div>
                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        <Controller
                          name={`availability.${index}.endTime`}
                          control={form.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel>End</FieldLabel>
                              <div className="relative">
                                <Clock3 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                  type="time"
                                  {...field}
                                  disabled={!availability[index]?.isEnabled}
                                  className="h-11 rounded-xl pl-9"
                                  aria-invalid={fieldState.invalid}
                                />
                              </div>
                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end border-t pt-6">
              <Button type="submit" className="rounded-xl" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Schedule"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit rounded-2xl border-border/60">
        <CardHeader>
          <CardTitle className="text-xl">Summary</CardTitle>
          <CardDescription>
            Quick overview of your current weekly availability.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-2xl border border-border/60 p-4">
            <p className="text-sm text-muted-foreground">Timezone</p>
            <p className="mt-1 font-medium">{form.watch("timezone")}</p>
          </div>

          <div className="space-y-2">
            {availability.map((day) => (
              <div
                key={day.dayOfWeek}
                className="flex items-center justify-between rounded-xl border border-border/60 px-4 py-3"
              >
                <span className="text-sm font-medium">{day.dayOfWeek}</span>
                <span className="text-sm text-muted-foreground">
                  {day.isEnabled
                    ? `${day.startTime} - ${day.endTime}`
                    : "Unavailable"}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}