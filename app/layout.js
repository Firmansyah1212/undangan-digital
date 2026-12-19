import "./globals.css";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { SITE } from "@/lib/site";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
});
const ui = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-ui",
});

export const metadata = {
  title: `${SITE.brand} | Undangan pernikahan digital`,
  description: "Undangan pernikahan digital dengan RSVP, galeri, musik, dan nama tamu di link.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${ui.variable}`}>
      <body>{children}</body>
    </html>
  );
}
