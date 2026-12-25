import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "light" | "dark";
}

export default function Logo({ className = "", variant = "dark" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 select-none group shrink-0 ${className}`}
      aria-label="Sangeetha Safety Nets Home"
    >
      <div className="relative h-10 w-10 aspect-square shrink-0 transition-transform duration-200 group-hover:scale-105">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          className="w-full h-full"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="92" height="92" rx="22" fill="#0F3D3E" />
          <rect
            x="10"
            y="10"
            width="80"
            height="80"
            rx="18"
            fill="none"
            stroke="#E5E3DC"
            strokeWidth="2.5"
            opacity="0.55"
          />
          <path
            d="M 66 29 C 61 24, 50 23, 41 26 C 32 29, 29 36, 30 43 C 31 50, 41 52, 54 55 C 67 58, 72 64, 70 71 C 68 78, 57 81, 45 79 C 36 78, 31 74, 28 69"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <circle cx="67" cy="29" r="4.5" fill="#A9442B" />
          <circle cx="28" cy="69" r="4.5" fill="#A9442B" />
        </svg>
      </div>

      <div className="flex flex-col text-left shrink-0">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-tight leading-none ${isLight ? "text-white" : "text-[#0F3D3E]"
            }`}
        >
          Sangeetha Safety Nets
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide mt-1 leading-none ${isLight ? "text-slate-300" : "text-[#5C6668]"
            }`}
        >
          Sangeetha Enterprises
        </span>
      </div>
    </Link>
  );
}
