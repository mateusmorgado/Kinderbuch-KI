import "./globals.css";
import LocalFont from "next/font/local";
import Providers from "./providers";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/next";

//the fonts need to be fixed. in the html, Roca2 should be passed as variable and not as a className so all the weights are added can be used. somehow only the regular weight is being able to be used (the first one in the array)

const Roca2 = LocalFont({
  src: [
    { path: "/fonts/Roca2-Black.ttf", weight: "900", style: "normal" },
    { path: "/fonts/Roca2.ttf", weight: "400", style: "normal" },
    { path: "/fonts/Roca2-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-roca2",
});

export const metadata = {
  title: "Kinderbuch",
  description: "Moderne Technologie für aktive Erzähler",
  icons: {
    icon: [{ url: "/K.svg", type: "image/svg+xml" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets env(safe-area-inset-*) report the notch and gesture bar.
  viewportFit: "cover",
};

// Runs before the first paint, so night mode does not flash the day background.
const NIGHT_MODE_SCRIPT = `try{if(localStorage.getItem("nightMode")==="true")document.documentElement.dataset.theme="night"}catch{}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="de"
      className={`${Roca2.className} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NIGHT_MODE_SCRIPT }} />
      </head>
      <body className="fixed inset-0 overflow-hidden text-[#2c2c2c] h-full">
        <div className="site-background bg-[#e6bfc4] bg-[url('/background.webp')] md:bg-[url('/background-w.webp')] fixed md:absolute inset-0 z-[-1] bg-cover bg-center bg-no-repeat" />
        <main className="h-full w-full overflow-hidden">
          <Providers>{children}</Providers>
        </main>
        <Toaster position="top-center" />
        <Analytics />
      </body>
    </html>
  );
}
