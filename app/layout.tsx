import type { Metadata } from "next";
import { headers } from "next/headers";
import { ThemeProvider } from "next-themes";
import { Providers } from "@/components/providers";
import { SessionProvider } from "@/components/session-provider";
import { auth } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbit",
  description: "A product workspace  for your next big thing.",
};
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({ headers: await headers() });
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <Providers>
            <SessionProvider session={session}>{children}</SessionProvider>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
