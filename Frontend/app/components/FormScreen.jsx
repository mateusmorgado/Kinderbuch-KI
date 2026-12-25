"use client";
import Link from "next/link";
import Character from "../world/cast";
import Stage from "../world/Stage";
import SiteHeader from "./SiteHeader";

// The screen for login and register: a sheet of paper in one of the places,
// with a character looking over its top edge. Set `shy` while a password is
// being typed, and they cover their eyes.
export default function FormScreen({ back, place, guest, shy, title, subtitle, children, actions, footer, onSubmit }) {
  return (
    <Stage hero={null} place={place}>
      <SiteHeader back={back} />
      <main className="mx-auto w-full max-w-md px-4 pt-2 pb-16 sm:pt-[4vh]">
        <div className="-mb-9 flex justify-center">
          <Character name={guest} shy={shy} className="w-44 sm:w-52" />
        </div>
        <form onSubmit={onSubmit} className="sheet relative px-6 py-7 sm:px-9 sm:py-8">
          <h1 className="font-display text-3xl font-black leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-1.5 text-lg leading-snug opacity-80">{subtitle}</p>
          <div className="mt-6 flex flex-col gap-4">{children}</div>
          <div className="mt-7">{actions}</div>
          {footer && <p className="mt-5 text-center">{footer}</p>}
        </form>
      </main>
    </Stage>
  );
}

export function FormLink({ href, children }) {
  return (
    <Link href={href} className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-4">
      {children}
    </Link>
  );
}
