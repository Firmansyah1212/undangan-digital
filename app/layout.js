import "./globals.css";
import "./fx.css";
import "./themes.css";
import "./premium.css";
import "./premium2.css";
import "./premium3.css";
import "./premium4.css";
import "./premium5.css"; // urutan penting: globals, fx, themes, premium
import "./distinct-themes.css";
import "./minimalism-dark-red.css";
import "./emerald-royal.css";
import "./enchanted-floral-royale.css";
import "./white-classic.css";
import "./blue-serenity.css";
import "./sage-botanical.css";
import "./enchanted-anime.css";
import "./obsidian-royale.css";
import "./sakura-serenity.css";
import "./enchanted-fairytale.css";
import "./noor-al-jannah.css";
import "./french-chateau.css";
import "./double-happiness.css";
import "./enchanted-forest.css";
import "./masquerade.css";
import "./promo.css";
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
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
});

export const metadata = {
  title: { default: `${SITE.brand} | Undangan pernikahan digital`, template: `%s | ${SITE.brand}` },
  description: `${SITE.brand}: ${SITE.tagline}. Undangan pernikahan digital dengan RSVP, galeri, musik, dan nama tamu di link.`,
  applicationName: SITE.brand,
  openGraph: { siteName: SITE.brand, title: `${SITE.brand} | Undangan pernikahan digital`, description: SITE.tagline, type: "website", locale: "id_ID" },
};

// Font tema undangan dimuat lewat link biasa (bukan next/font) supaya build tidak
// bergantung pada pembacaan CSS font saat build.
const THEME_FONTS =
  "https://fonts.googleapis.com/css2" +
  "?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" +
  "&family=Great+Vibes" +
  "&family=Dancing+Script:wght@500;600" +
  "&family=Cinzel:wght@400;500;600" +
  "&family=Jost:wght@300;400;500" +
  "&family=Noto+Serif+JP:wght@400;500;600" +
  "&family=Lora:ital,wght@0,400;0,500;1,400" +
  "&family=Amiri:wght@400;700" +
  "&family=Shrikhand" +
  "&family=Space+Mono:ital,wght@0,400;0,700;1,400" +
  "&family=Press+Start+2P" +
  "&display=swap";

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${ui.variable} ${script.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={THEME_FONTS} />
      </head>
      <body>{children}</body>
    </html>
  );
}

