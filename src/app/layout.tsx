import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMS Exam Database | UBC",
  description: "Browse past exams from the AMS Tutoring archive. A resource for UBC students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
