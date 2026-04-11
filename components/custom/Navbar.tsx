"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, CalendarDays, Moon, Sun } from "lucide-react"

import { UserButton } from "@clerk/nextjs"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"

const navItems = [
  { label: "Events", href: "/events" },
  { label: "Schedule", href: "/schedule" },
]

export function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  const isDark = theme === "dark"

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left */}
        <div className="flex items-center gap-8">

          <Link href="/events" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="flex space-x-2 items-center justify-center">
                <CalendarDays className="h-5 w-5" />
                <span className="text-xl tracking-wide">Slotly</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link key={item.href} href={item.href}>
                  <span
                    className={cn(
                      "inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Right */}
        <div className="hidden items-center gap-3 md:flex">

          <div className="flex items-center">
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl cursor-pointer"
              onClick={() => setTheme(isDark ? "light" : "dark")}
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>

          <div className="flex items-center">
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-9 w-9 rounded-full",
                },
              }}
            />
          </div>

          
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden p-5">
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-9 w-9 rounded-full",
              },
            }}
          />

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-xl">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-75 sm:w-90">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="flex items-center gap-2 text-left">
                  <div className="flex leading-none">
                    <CalendarDays className="h-5 w-5" />
                    <span className="text-base font-bold">Slotly</span>
                  </div>

                  <div className="p-4">
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-xl cursor-pointer"
                      onClick={() => setTheme(isDark ? "light" : "dark")}
                    >
                      {isDark ? (
                        <Sun className="h-5 w-5" />
                      ) : (
                        <Moon className="h-5 w-5" />
                      )}
                    </Button>
                  </div>
                </SheetTitle>

                <SheetDescription className="text-left text-muted-foreground">
                  Navigate through Slotly app
                </SheetDescription>
              </SheetHeader>

              <div className="m-6 flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)

                  return (
                    <Link key={item.href} href={item.href}>
                      <span
                        className={cn(
                          "flex h-11 items-center rounded-xl px-4 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  )
                })}

                <div className="m-4 border-t pt-4">
                  <Button asChild className="w-full rounded-xl">
                    <Link href="/events/new"> New Event </Link>
                  </Button>
                </div>

              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}