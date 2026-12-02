import { Caveat, Lora, Plus_Jakarta_Sans, Special_Elite } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans",
});

const serif = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
});

const mono = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
});

export const metadata = {
  title: {
    default: "freddie + effy • skins",
    template: "%s • skins",
  },
  description: "Carta de amor inspirada em Skins (Freddie & Effy)",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${serif.variable} ${hand.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
