import { Button } from "@/components/ui/button";
import { SignInButton, SignOutButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function HomePage() {

  const { userId } = await auth()
  if(userId != null) redirect('/events')

  return (
    <div className="flex items-center justify-center">
      <Button asChild>
        <SignInButton />
      </Button>

      <Button asChild>
        <SignUpButton />
      </Button>

      <Button asChild>
        <SignOutButton />
      </Button>

      
      <UserButton />
      

    </div>
  );
}
