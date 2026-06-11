import { Caprasimo, Schibsted_Grotesk, Vazirmatn } from "next/font/google";
import "./globals.css";

const caprasimo = Caprasimo({
  variable: "--font-caprasimo",
  weight: "400",
  subsets: ["latin"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

export const metadata = {
  title: "mroom — Made to inspire Mood",
  description:
    "Handmade Samurai and Mochi lamps. Pick your shade, pick your base, pull the cord. mroom.studio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-mood="night"
      className={`${caprasimo.variable} ${schibsted.variable} ${vazirmatn.variable} h-full antialiased`}
    >
      <body className="grain min-h-full">{children}</body>
    </html>
  );
}
