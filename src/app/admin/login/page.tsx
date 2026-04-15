"use client";

import { SignIn } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/10 to-background px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="mt-2 text-muted-foreground">
            Access the admin dashboard
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <SignIn
            appearance={{
              elements: {
                rootBox: "w-full",
              },
            }}
          />
        </div>

        <div className="text-center">
          <Button variant="link" asChild>
            <Link href="/login">Customer Login</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}