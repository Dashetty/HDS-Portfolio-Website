import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

export const nohemi = localFont({
  src: [
    { path: "./app/fonts/Nohemi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./app/fonts/Nohemi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./app/fonts/Nohemi-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./app/fonts/Nohemi-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-nohemi",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});
