import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Next Airline",
  description: "Flight log management assignment",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}