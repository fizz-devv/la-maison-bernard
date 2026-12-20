interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-10 w-10" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-copper"
      />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 3"
        className="text-copper/60"
      />
      <path
        d="M32 14C32 14 35.5 18 35.5 22C35.5 24 33.8 25.5 32 26C30.2 25.5 28.5 24 28.5 22C28.5 18 32 14 32 14Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        className="text-copper"
      />
      <path
        d="M32 26V48"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        className="text-copper"
      />
      <text
        x="32"
        y="40.5"
        textAnchor="middle"
        className="fill-espresso font-display text-[17px] font-semibold tracking-wide"
        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
      >
        M·B
      </text>
    </svg>
  );
}
