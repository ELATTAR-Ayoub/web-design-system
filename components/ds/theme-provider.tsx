import { ThemeProvider as NextThemes } from "next-themes";

/* A server component: next-themes ships its own client boundary, so this
   wrapper only fixes the options and adds no client code of its own. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemes>
  );
}
