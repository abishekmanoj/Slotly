import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";


export const metadata: Metadata = {
  title: "Slotly",
  description: "Book your appointments",
};

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

    const { userId } = await auth()
    if(userId != null) redirect('/')

    return (
        <div className={cn('min-h-screen flex justify-center items-center')}>
            {children}
        </div>
    );
}
