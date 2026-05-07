import "~/styles/globals.css";

import { type Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import LiveChat from "~/components/LiveChat";

export const metadata: Metadata = {
  title: "GamerConnect | Meet, Match, Play",
  description:
    "Moderne Gamer-Plattform fuer IRL Meetups, Squad-Findung und schnelle Verabredungen zum Zocken.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const rajdhani = Rajdhani({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-rajdhani",
});

const orbitron = Orbitron({
  weight: ["500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${rajdhani.variable} ${orbitron.variable}`}>
      <body>
        {children}
        <LiveChat />
      </body>
    </html>
  );
}
