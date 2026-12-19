import "./globals.css";
import "./themes.css"; // harus setelah globals.css
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Cormorant_Garamond,
  Pinyon_Script,
} from "next/font/google";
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
// font untuk tema Burgundy Vintage
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export const metadata = {
  title: `${SITE.brand} | Undangan pernikahan digital`,
  description: "Undangan pernikahan digital dengan RSVP, galeri, musik, dan nama tamu di link.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${ui.variable} ${serif.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
