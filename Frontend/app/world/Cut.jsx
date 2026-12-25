"use client";
import { useId } from "react";

// A piece of cut paper: one flat shape, lit from the top left. The shape is
// drawn once in its shade colour and once more in its own colour, nudged
// towards the light and clipped, so every form in the app gets the same
// shadow edge along its lower right side.
export default function Cut({ d, fill, shade, dx = -9, dy = -7, children, ...rest }) {
  const id = `cut${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <g {...rest}>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill={shade} />
      <g clipPath={`url(#${id})`}>
        <path d={d} fill={fill} transform={`translate(${dx} ${dy})`} />
        {children}
      </g>
    </g>
  );
}

// SVG path of a circle or ellipse, so round shapes can be cut from paper too.
export const oval = (cx, cy, rx, ry = rx) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
