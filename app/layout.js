import "./globals.css";
import "./themes.css"; // harus setelah globals.css
import { Playfair_Display, Plus_Jakarta_Sans, Pinyon_Script } from "next/font/google";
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
// font tulisan tangan untuk tema Burgundy Vintage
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
    <html lang="id" className={`${display.variable} ${ui.variable} ${script.variable}`}>
      <head>
        {/* Cormorant Garamond dimuat lewat link biasa (next/font gagal membacanya saat build) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
