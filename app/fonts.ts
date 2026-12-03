import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Shared by the [lang] root layout and global-not-found, which bypasses layouts. */
export const fontVariables = `${geistSans.variable} ${geistMono.variable}`;
