import type { Metadata } from "next";
import { ProtectedShell } from "@/components/layout/ProtectedShell";

import "./globals.css";

export const metadata: Metadata = {
  title: "Your Persona",
  description: "Frontend-only personal AI assistant UI prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var saved = localStorage.getItem("your-persona-ui-store");
                  var parsed = saved ? JSON.parse(saved) : null;
                  var theme = parsed && parsed.state ? parsed.state.theme : "light";
                  var dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
                  document.documentElement.classList.toggle("dark", dark);
                  document.documentElement.style.colorScheme = dark ? "dark" : "light";
                } catch (error) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased transition-colors">
        <ProtectedShell>{children}</ProtectedShell>
      </body>
    </html>
  );
}