import { Navbar } from "@/components/custom/Navbar"

export default function PrivateLayout({ children,}: { children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-background">
        <Navbar />
        <main>
            {children}
        </main>
    </div>
  )
}