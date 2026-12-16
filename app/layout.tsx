import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Radix Dialog onFocusOutside Tab Switch Repro",
  description:
    "Minimal reproduction for non-modal Dialog closing on browser tab switch via DismissableLayer onFocusOutside.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-zinc-50 p-8 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
        <div className="mx-auto max-w-2xl">{children}</div>
      </body>
    </html>
  );
}
