"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Button from "./components/Button";
import ExperienceControls, {
  useLanguagePreference,
} from "./components/ExperienceControls";
import Image from "next/image";
import { getToken } from "./utils/auth";
import FeaturesOverview from "./components/FeaturesOverview";

const contributors = [
  { name: "Mateus Morgado", href: "https://github.com/mateusmorgado" },
  { name: "jpg344", href: "https://github.com/jpg344" },
  { name: "Rosa Chapoteau", href: "https://github.com/XRayhanna" },
  {
    name: "Koray Goekalp",
    href: "https://github.com/search?q=Koray+Goekalp&type=users",
  },
  { name: "kogo1011", href: "https://github.com/kogo1011" },
  { name: "Rene", href: "https://github.com/renapEvil" },
];

export default function Home() {
  const router = useRouter();
  const [language] = useLanguagePreference();
  const isGerman = language === "de";

  useEffect(() => {
    // Logged-in users go straight to their dashboard
    if (getToken()) {
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <>
      <div className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-20">
        <ExperienceControls />
      </div>
      <div className="fixed -right-4 -bottom-3 sm:-right-9 sm:-bottom-5 md:-bottom-1 md:right-15 block slide-in-bt">
        <Image
          src="/misc/girl-mag.png"
          alt=""
          width={120}
          height={400}
          className="w-[72px] sm:w-[120px] md:w-[160px] xl:w-[200px]"
        />
      </div>

      <div className="fixed left-0 top-[40%] sm:top-1/3 md:top-1/2 -translate-y-1/2 block slide-in-lr">
        <Image
          src="/kids/boy-peek.png"
          alt=""
          width={100}
          height={400}
          className="fade-bottom w-[60px] sm:w-[100px] md:w-[140px] xl:w-[180px]"
        />
      </div>
      <div className="fixed right-0 top-[30%] sm:top-[25%] md:right-4 md:top-[18%] lg:top-1/4 -translate-y-1/2 block slide-in-rl">
        <Image
          src="/misc/dragon.webp"
          alt=""
          width={118}
          height={103}
          className="dragon-float w-[76px] sm:w-[118px] md:w-[180px] lg:w-[260px] xl:w-[300px]"
        />
      </div>
      <div className="h-full overflow-y-auto">
        <div className="flex flex-col min-h-full justify-between pt-14 sm:pt-8 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:pb-[max(2rem,env(safe-area-inset-bottom))] px-2 items-center text-center">
          <div className="flex w-full flex-1 flex-col items-center justify-center">
            <Image
              src="/kinderbuch.svg"
              alt="Kinderbuch"
              width={420}
              height={200}
              priority
              className="mb-8 h-auto w-[230px] sm:mb-10 sm:w-[420px] xl:w-[480px] night:invert night:hue-rotate-180"
            />

            <h1 className="relative z-10 max-w-[13rem] text-balance text-2xl font-black leading-tight sm:max-w-md sm:text-4xl xl:max-w-lg xl:text-5xl">
              {isGerman
                ? "Wo Träume zu Geschichten werden"
                : "Where dreams become stories"}
            </h1>
            <p className="relative z-10 mt-3 max-w-[15rem] text-balance text-sm leading-relaxed sm:mt-4 sm:max-w-md sm:text-lg">
              {isGerman
                ? "Aus einem Satz wird eine ganze Kindergeschichte, mit Bild und zum Anhören."
                : "One sentence becomes a whole children’s story, with a picture and a voice."}
            </p>

            <div className="relative z-10 mt-7 grid grid-cols-1 justify-items-center gap-3 font-black sm:mt-9 sm:gap-4">
              <Button variant="glow" className="w-48 sm:w-64 whitespace-nowrap" href="/generate">
                {isGerman ? "Jetzt ausprobieren" : "Try it now"} ✨
              </Button>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <Button variant="primary" className="w-48 sm:w-40 whitespace-nowrap" href="/register">
                  {isGerman ? "Registrieren" : "Sign up"}
                </Button>
                <Button variant="secondary" className="w-48 sm:w-40 whitespace-nowrap" href="/login">
                  {isGerman ? "Login" : "Log in"}
                </Button>
              </div>
            </div>
          </div>

          <footer className="relative z-10 mt-6 max-w-3xl px-16 sm:max-w-sm sm:px-0 lg:max-w-3xl pb-2 text-[0.7rem] sm:text-xs font-bold">
            <FeaturesOverview />
            <hr className="mx-auto my-3 w-24 border-t-2 border-current opacity-20" />
            <p className="mb-1 uppercase tracking-widest opacity-70">
              {isGerman ? "Mitwirkende" : "Contributors"}
            </p>
            <p className="leading-relaxed opacity-80">
              {contributors.map((contributor, index) => (
                <span key={contributor.name}>
                  {index > 0 && " · "}
                  <a
                    href={contributor.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-opacity hover:opacity-70 hover:underline hover:underline-offset-2 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-1"
                    aria-label={`Visit ${contributor.name} on GitHub`}
                  >
                    {contributor.name}
                  </a>
                </span>
              ))}
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
