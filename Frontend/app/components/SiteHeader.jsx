"use client";
import Link from "next/link";
import ExperienceControls from "./ExperienceControls";
import Icon from "./Icons";
import Logo from "./Logo";

// The bar on top of every page: the way back (or the logo), then links and
// the language and night switches.
export default function SiteHeader({ back, home = "/", children }) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-3 sm:px-8 sm:pt-5">
      {back ? (
        <Link
          href={back.href}
          onClick={back.onClick}
          className="-ml-1 flex min-h-11 min-w-0 items-center gap-2 rounded-xl px-1 text-lg font-semibold underline-offset-4 hover:underline"
        >
          <Icon name="back" />
          <span className="truncate">{back.label}</span>
        </Link>
      ) : (
        <Link href={home} className="flex min-h-11 items-center rounded-xl">
          <Logo className="h-[19px] w-auto sm:h-[30px]" />
        </Link>
      )}
      <div className="flex items-center gap-1.5 sm:gap-5">
        {children}
        <ExperienceControls />
      </div>
    </header>
  );
}
