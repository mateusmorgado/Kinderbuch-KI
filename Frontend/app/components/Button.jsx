"use client";
import Link from "next/link";

const VARIANTS = {
  primary: "bg-tomato text-white shadow-[0_4px_0_0_var(--color-tomato-edge)] hover:brightness-110",
  secondary: "bg-paper text-ink shadow-[0_4px_0_0_var(--color-paper-edge)] hover:brightness-[1.03] night:hover:brightness-125",
  quiet: "underline decoration-2 underline-offset-4 hover:decoration-4",
};

const SIZES = {
  md: "min-h-12 px-6 py-2.5 text-lg",
  sm: "min-h-11 px-4 py-1.5 text-base",
};

let clickSound;

const playClick = () => {
  clickSound ??= new Audio("/sounds/click.mp3");
  clickSound.volume = 0.5;
  clickSound.currentTime = 0;
  // Browsers may refuse to play; the click works without sound too.
  clickSound.play()?.catch(() => {});
};

// A button cut from paper that can be pressed down. With `href` it is a link.
export default function Button({
  variant = "primary",
  size = "md",
  children,
  href,
  onClick,
  className = "",
  disabled,
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2.5 rounded-2xl text-center font-semibold leading-tight transition ${
    variant === "quiet" ? "" : "active:translate-y-[3px] active:shadow-none"
  } ${SIZES[size]} ${VARIANTS[variant]} ${disabled ? "cursor-not-allowed opacity-60" : ""} ${className}`;

  const handleClick = (event) => {
    playClick();
    onClick?.(event);
  };

  if (href) {
    return (
      <Link href={href} className={classes} onClick={handleClick} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} onClick={handleClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
