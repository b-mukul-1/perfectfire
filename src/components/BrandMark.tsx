import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandMark({ variant = "dark", className = "" }: BrandMarkProps) {
  const subColor = variant === "dark" ? "text-[#CBD7E4]" : "text-[#154970]";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="44"
        height="36"
        viewBox="0 0 120 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="bm-flame" x1="60" y1="6" x2="60" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFC824" />
            <stop offset="58%" stopColor="#FF8C12" />
            <stop offset="100%" stopColor="#EB5A00" />
          </linearGradient>
          <linearGradient id="bm-helmet" x1="10" y1="42" x2="110" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2474AD" />
            <stop offset="100%" stopColor="#124770" />
          </linearGradient>
        </defs>

        {/* Blue engineered dome shoulders */}
        <path
          d="M6 88 C15 85, 20 75, 25 64 C31 52, 37 46, 42 43 L44 56 C44 74, 51 85, 60 85 C69 85, 76 74, 76 56 L78 43 C83 46, 89 52, 95 64 C100 75, 105 85, 114 88 L6 88 Z"
          fill="url(#bm-helmet)"
        />
        {/* Silver-white cradle collar */}
        <path
          d="M41 42 C41 68, 50 82, 60 82 C70 82, 79 68, 79 42 L74 45 C74 64, 68 77, 60 77 C52 77, 46 64, 46 45 Z"
          fill="#FFFFFF"
        />
        {/* Left white gear */}
        <g transform="translate(31, 74)" fill="#FFFFFF">
          <path d="M-2,-7.5 L2,-7.5 L2.5,-5.5 A5.8,5.8 0 0 1 4.2,-4.7 L5.8,-5.8 L7.5,-3.2 L5.9,-2 A5.8,5.8 0 0 1 6.1,0 L7.8,1.3 L6.2,4.2 L4.4,3.6 A5.8,5.8 0 0 1 2.7,5 L2.9,7 L-0.3,7.5 L-1,5.6 A5.8,5.8 0 0 1 -3.1,5.1 L-4.6,6.2 L-6.9,3.9 L-5.6,2.2 A5.8,5.8 0 0 1 -6,0.3 L-7.8,-0.8 L-6.6,-3.9 L-4.6,-3.4 A5.8,5.8 0 0 1 -3.1,-5 Z" />
          <circle cx="0" cy="0" r="3" fill="#144D78" />
        </g>
        {/* Right white gear */}
        <g transform="translate(89, 74)" fill="#FFFFFF">
          <path d="M-2,-7.5 L2,-7.5 L2.5,-5.5 A5.8,5.8 0 0 1 4.2,-4.7 L5.8,-5.8 L7.5,-3.2 L5.9,-2 A5.8,5.8 0 0 1 6.1,0 L7.8,1.3 L6.2,4.2 L4.4,3.6 A5.8,5.8 0 0 1 2.7,5 L2.9,7 L-0.3,7.5 L-1,5.6 A5.8,5.8 0 0 1 -3.1,5.1 L-4.6,6.2 L-6.9,3.9 L-5.6,2.2 A5.8,5.8 0 0 1 -6,0.3 L-7.8,-0.8 L-6.6,-3.9 L-4.6,-3.4 A5.8,5.8 0 0 1 -3.1,-5 Z" />
          <circle cx="0" cy="0" r="3" fill="#144D78" />
        </g>
        {/* Central flame */}
        <path
          d="M60 8 C66 20, 68 30, 65 39 C68 36, 71 33, 72 28 C76 34, 79 42, 79 53 C79 67, 71 76, 60 76 C49 76, 41 67, 41 53 C41 47, 43 41, 47 37 C46 41, 48 44, 50 45 C47 39, 47 30, 52 24 C51 28, 53 31, 54 32 C54 24, 56 16, 60 8 Z"
          fill="url(#bm-flame)"
        />
      </svg>

      <span className="flex flex-col leading-none" aria-hidden="true">
        <span className="font-display text-[1.08rem] font-extrabold tracking-[0.06em] uppercase bg-gradient-to-r from-[#FFB11A] via-[#FF8512] to-[#F36B32] bg-clip-text text-transparent">
          PERFECT
        </span>
        <span
          className={`text-[0.68rem] font-semibold tracking-[0.22em] uppercase mt-1 ${subColor}`}
        >
          FIRE ENGINEERS
        </span>
      </span>
      <span className="sr-only">Perfect Fire Engineers</span>
    </span>
  );
}
