"use client";
import { useRef } from "react";
import Scene, { placeStyle } from "./scenes";
import { useLook } from "./useLook";

// A page (or section) that stands inside a scene: the sky fills everything,
// the picture sits on the bottom edge and the content goes on top.
export default function Stage({ hero, place, quest, mood, prop, className = "", sceneClassName = "h-[62%] sm:h-full", children }) {
  const ref = useRef(null);
  useLook(ref);

  return (
    <div ref={ref} className={`place overflow-hidden ${className}`} style={placeStyle(place)}>
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${sceneClassName}`}>
        <Scene hero={hero} place={place} quest={quest} mood={mood} prop={prop} />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
