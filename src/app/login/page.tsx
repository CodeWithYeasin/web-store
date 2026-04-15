"use client";

import { SignIn } from "@clerk/nextjs";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/10 to-background px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="mt-2 text-muted-foreground">
            Sign in to continue shopping
          </p>
        </div>

        <div className="space-y-4">
          <Button
            asChild
            className="w-full h-12 text-lg"
            variant="outline"
          >
            <Link href="/oauth/google">
              <FcGoogle className="mr-2 h-5 w-5" />
              Continue with Google
            </Link>
          </Button>
          <Button
            asChild
            className="w-full h-12 text-lg"
            variant="outline"
          >
            <Link href="/oauth/facebook">
              <FaFacebook className="mr-2 h-5 w-5 text-blue-600" />
              Continue with Facebook
            </Link>
          </Button>
          <Button
            asChild
            className="w-full h-12 text-lg"
            variant="outline"
          >
            <Link href="/oauth/instagram">
              <FaInstagram className="mr-2 h-5 w-5" />
              Continue with Instagram
            </Link>
          </Button>
          <Button
            asChild
            className="w-full h-12 text-lg"
            variant="outline"
          >
            <Link href="/oauth/whatsapp">
              <FaWhatsapp className="mr-2 h-5 w-5 text-green-500" />
              Continue with WhatsApp
            </Link>
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <SignIn />
        </div>
      </div>
    </div>
  );
}