type IconProps = { className?: string };

export function HairIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M20 14c8 0 10 8 10 14s-4 22-4 22-8-2-10-14c-2-10 0-22 4-22Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 14c-8 0-10 8-10 14s4 22 4 22 8-2 10-14c2-10 0-22-4-22Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MakeupIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="2.2" />
      <path d="M31 31 46 46" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M46 46c2 2 6 2 8 0s2-6 0-8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FloralIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path d="M32 10c4 6 4 12 0 16-4-4-4-10 0-16Z" fill="currentColor" />
      <path d="M32 26c-6-2-11 1-13 6 5 3 11 1 13-6Z" fill="currentColor" />
      <path d="M32 26c6-2 11 1 13 6-5 3-11 1-13-6Z" fill="currentColor" />
      <path d="M32 26v28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function BouquetIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M32 46c10-6 16-14 16-22a10 10 0 0 0-16-8 10 10 0 0 0-16 8c0 8 6 16 16 22Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M22 50h20l-3 6H25l-3-6Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SunIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M32 8v7M32 49v7M8 32h7M49 32h7M15.5 15.5l5 5M43.5 43.5l5 5M48.5 15.5l-5 5M20.5 43.5l-5 5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MoonIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M42 14c-10 2-17 11-17 21 0 12 9.5 21 21 21 4 0 7.7-1.1 10.9-3-6.5 3.9-14.7 4.6-22 1-11-5.5-15.5-18.8-10-29.8C27.3 18.1 34 14.2 42 14Z"
        fill="currentColor"
      />
      <path d="M46 12l1.4 3.6L51 17l-3.6 1.4L46 22l-1.4-3.6L41 17l3.6-1.4L46 12Z" fill="currentColor" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 12h15M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
