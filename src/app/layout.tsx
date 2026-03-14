import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Barton Springs Car Wash | Full-Service Hand Car Wash in Austin, TX",
  description:
    "Premium full-service hand car wash on South Lamar in Austin, TX. Car detailing, interior cleaning, and executive wash packages. Open daily.",
  keywords: "car wash, Austin, South Lamar, hand car wash, car detailing, Barton Springs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
