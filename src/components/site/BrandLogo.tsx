
import Image from "next/image";

interface BrandLogoProps {
  darkSurface?: boolean;
  variant?: "wordmark" | "symbol" | "square";
  className?: string;
}

export function BrandLogo({
  darkSurface = false,
  variant = "wordmark",
  className = "",
}: BrandLogoProps) {
  const assets = {
    wordmark: {
      light: "/brand/rayasana-wordmark-tagline.svg",
      dark: "/brand/rayasana-wordmark-tagline-dark.svg",
      width: 440,
      height: 180,
    },
    symbol: {
      light: "/brand/rayasana-symbol-tagline.svg",
      dark: "/brand/rayasana-symbol-tagline-dark.svg",
      width: 440,
      height: 180,
    },
    square: {
      light: "/brand/rayasana-mark-square.svg",
      dark: "/brand/rayasana-mark-square-dark.svg",
      width: 500,
      height: 500,
    },
  };

  const asset = assets[variant];

  return (
    <Image
      src={darkSurface ? asset.dark : asset.light}
      alt="Rayasana — Intelligent Tools. Better Decisions."
      width={asset.width}
      height={asset.height}
      priority={!darkSurface}
      className={`object-contain ${
        variant === "square"
          ? "h-10 w-10"
          : "h-[54px] w-[145px] sm:w-[165px]"
      } ${className}`}
    />
  );
}
