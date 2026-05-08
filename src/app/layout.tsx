import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Diet & Fitness Tracker | Professional Nutrition & Workout Management",
  description: "Track your daily food intake, nutrition goals, meal timing, and workouts with our modern fitness tracker app. Mobile-responsive, offline-first, and completely local data storage.",
  keywords: ["diet tracker", "fitness tracker", "nutrition tracker", "meal tracker", "workout logger"],
  openGraph: {
    title: "Diet & Fitness Tracker",
    description: "Track your nutrition and fitness goals with ease",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">{children}</body>
    </html>
  );
}
