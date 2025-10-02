import { ReactNode } from 'react';
import "./globals.css";
import SVGIcons from "@/components/SVGIcons";

export const metadata = {
  title: "Face Match Dice Game",
  description: "A multiplayer dice matching game built with Next.js and Firebase.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SVGIcons />
        <main>{children}</main>
      </body>
    </html>
  );
}