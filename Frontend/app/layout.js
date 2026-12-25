import "./globals.css";
import LocalFont from "next/font/local";
import { Jost } from "next/font/google";
import Providers from "./providers";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";

const roca2 = LocalFont({
  src: [
    { path: "./fonts/Roca2.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Roca2-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Roca2-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-roca2",
});

const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });

const description =
  "One sentence becomes a children's story with a picture and a voice. Pick a hero, a place and what happens, and watch.";

export const metadata = {
  metadataBase: new URL("https://kinderbuch-ki.vercel.app"),
  title: "Kinderbuch",
  description,
  icons: {
    icon: [{ url: "/K.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Kinderbuch",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "A little dragon finds a lost star in the magic forest." }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets env(safe-area-inset-*) report the notch and gesture bar.
  viewportFit: "cover",
};

// Sets night mode before the first paint, so the page never flashes.
const themeScript = `try{if(localStorage.getItem("nightMode")==="true")document.documentElement.dataset.theme="night"}catch{}`;

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${roca2.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              borderRadius: "1rem",
              background: "var(--color-paper)",
              color: "var(--color-ink)",
              fontWeight: 500,
            },
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
