import { Inter as FontSans } from "next/font/google"

import { cn } from "@/lib/utils"
import './globals.css'
import { Metadata } from "next"
import { ClerkProvider } from "@clerk/nextjs"
import { dark } from "@clerk/ui/themes"
import Provider from "./Provider"

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: 'LiveText',
  description: 'Your collaborative editor',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen font-sans antialiased",
          fontSans.variable
        )}
      ><ClerkProvider
          appearance={{
            theme: dark,
            variables: { 
              colorPrimary: "#3371FF" ,
              fontSize: '16px'
            },
          }}>
          <Provider>
            {children}
          </Provider>
        </ClerkProvider></body>
    </html>
  );
}