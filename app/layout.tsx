import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etsy Keyword Spy – Track Competitor Tags & Keywords",
  description: "Monitor top-selling Etsy listings, track keyword changes, and get high-converting tag suggestions to grow your Etsy shop."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="49a4e590-6fa7-49e5-9059-837f1fc862fd"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
