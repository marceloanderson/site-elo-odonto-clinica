import logoElo from "@/assets/logo-elo-odonto-clinica.jpeg";

export function BrandSymbol({ className = "brand-symbol" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 50" fill="none" aria-hidden="true">
      <path
        d="M20 16C12 4 3 10 5 22c1 7 7 11 8 18 1 5 5 4 7-2 2 6 6 7 7 2 1-7 7-11 8-18C37 10 28 4 20 16Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9 17c6-2 10 2 11 7 1-5 5-9 11-7M20 24v11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Brand({ className = "" }: { className?: string }) {
  return (
    <a
      href="#inicio"
      aria-label="Elo Odonto Clínica — início"
      className={`brand ${className}`.trim()}
    >
      <img
        src={logoElo}
        alt="Elo Odonto Clínica"
        className="brand-logo h-14 w-auto object-contain sm:h-16"
      />
    </a>
  );
}
