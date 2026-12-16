const icons = {
  arrow: (
    <>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M6 18 18 6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41m0-14.14-1.41 1.41M6.34 17.66l-1.41 1.41" />
    </>
  ),
  moon: (
    <>
      <path d="M21 13.3A9 9 0 1 1 10.7 3 7.4 7.4 0 0 0 21 13.3Z" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="3" />
      <path d="m2.6 6.2 8.1 6.1a2.2 2.2 0 0 0 2.6 0l8.1-6.1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <path d="M7 2v4m10-4v4M3 9h18M7.5 13h.1m4.4 0h.1m4.4 0h.1m-9.1 4h.1m4.4 0h.1" />
    </>
  ),
  ghost: (
    <>
      <path d="M3.5 20V11a8.5 8.5 0 0 1 17 0v9a.8.8 0 0 1-1.3.6L16.5 18l-3.9 3.2a1 1 0 0 1-1.2 0L7.5 18l-2.7 2.6a.8.8 0 0 1-1.3-.6Z" />
      <path d="M9 10v2m6-2v2" strokeWidth="2" />
    </>
  ),
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}
