import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orus — Focused tools. One ecosystem.",
  description:
    "Orus builds focused tools for productivity and security. Explore Orus Mail, Orus Calendar and Ghost Net.",
  icons: { icon: "/assets/favicon.svg" },
};

// Restore the saved theme before the first paint, even on a statically rendered page.
const restoreTheme = `
  try {
    if (localStorage.getItem('orus-theme') === 'light') {
      document.documentElement.dataset.theme = 'light';
    }
  } catch {}
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" id="top" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body className="bg-canvas font-sans leading-[1.55] tracking-[-.012em] text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
