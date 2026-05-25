import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incident Slack Context Gatherer — Automatic Incident Reports",
  description: "Monitors incident channels and automatically collects relevant messages, links, and decisions into structured reports for engineering teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="162bcfa2-4771-4e13-a247-bab2f7e26991"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen antialiased">{children}</body>
    </html>
  );
}
