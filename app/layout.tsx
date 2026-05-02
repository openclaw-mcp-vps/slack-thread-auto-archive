import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackArchive – Auto-archive Slack threads after X days",
  description: "Automatically archive or delete old Slack threads based on customizable rules. Keep your channels clean and focused."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="98365114-a1fd-48c0-8d44-cfb49721f881"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
