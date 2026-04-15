import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "AI E-Commerce Store",
  description: "Modern AI-powered e-commerce store with live chat and social login",
};

import { Suspense } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "hsl(221.2 83.2% 53.3%)",
          colorBackground: "hsl(222.2 84% 4.3%)",
          colorInput: "hsl(217.2 32.6% 17.5%)",
          colorInputText: "hsl(210 40% 98%)",
        },
      }}
    >
      <html lang="en" className="dark">
        <body className={cn("min-h-screen bg-background font-sans antialiased")}>
          {children}
          <Suspense fallback={null}>
            <ChatWidget />
          </Suspense>
        </body>
      </html>
    </ClerkProvider>
  );
}