import type { Metadata } from "next";

import { ThemeProvider } from "@/components/ds/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";
import "../components/docs/docs-motion.css";

export const metadata: Metadata = {
  title: "Elattar's Design System",
  description:
    "The reading system: Geist, the shadcn neutral scale and three signal hues. Foundations, base components and an agent workspace, in light and dark.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // next-themes writes the theme onto <html> before hydration. Geist and
    // Geist Serif are self-hosted by the @font-face rules in styles/tokens.css.
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <TooltipProvider delayDuration={200}>{children}</TooltipProvider>
          <Toaster position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
