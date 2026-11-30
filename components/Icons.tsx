import type { ReactNode } from "react";

export type IconName =
  | "tooth"
  | "implant"
  | "braces"
  | "veneer"
  | "whitening"
  | "root"
  | "kids"
  | "shield"
  | "star"
  | "clock"
  | "pin"
  | "phone"
  | "calendar"
  | "sparkle"
  | "check"
  | "arrow"
  | "menu"
  | "close"
  | "instagram"
  | "telegram"
  | "whatsapp"
  | "heart"
  | "users"
  | "award"
  | "chevron";

const paths: Record<IconName, ReactNode> = {
  tooth: (
    <path d="M12 3.2c1.5 0 2.4.6 3.4.6 1.1 0 2.3-.6 3.3.4 1.4 1.4 1 3.5.4 5.4-.5 1.7-.6 3.4-.9 5.7-.2 1.7-.7 3.4-1.8 3.9-1.1.5-1.6-1.7-2.1-3.6-.3-.9-.8-1.4-1.4-1.4s-1.1.5-1.4 1.4c-.5 1.9-1 4.1-2.1 3.6-1.1-.5-1.6-2.2-1.8-3.9-.3-2.3-.4-4-.9-5.7-.6-1.9-1-4 .4-5.4 1-1 2.2-.4 3.3-.4 1 0 1.9-.6 3.4-.6Z" />
  ),
  implant: (
    <>
      <path d="M9 3.5h6l-1 3.2H10L9 3.5Z" />
      <path d="M12 6.7V21" />
      <path d="M9.8 9.4h4.4M10.2 12.4h3.6M10.6 15.4h2.8M11 18.4h2" />
    </>
  ),
  braces: (
    <>
      <path d="M4 8.5h16" />
      <path d="M7.5 8.5v4M12 8.5v4M16.5 8.5v4" />
      <path d="M6 15.5c1.6 2.6 3.6 4 6 4s4.4-1.4 6-4" />
    </>
  ),
  veneer: (
    <>
      <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
      <path d="m4 12 8 4.5 8-4.5" />
      <path d="m4 16.5 8 4.5 8-4.5" />
    </>
  ),
  whitening: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
    </>
  ),
  root: (
    <>
      <path d="M12 3.2c1.5 0 2.4.6 3.4.6 1.1 0 2.3-.6 3.3.4 1.4 1.4 1 3.5.4 5.4-.5 1.7-.6 3.4-.9 5.7-.2 1.7-.7 3.4-1.8 3.9" />
      <path d="M12 21v-3.5L9 12" />
    </>
  ),
  kids: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 10h.01M15 10h.01" />
      <path d="M8.5 14.5c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19 6v5.5c0 4.2-2.8 7.6-7 9.5-4.2-1.9-7-5.3-7-9.5V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  star: (
    <path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.8L12 3.5Z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5h2.2l1.5 3.7-1.9 1.4a11 11 0 0 0 5 5l1.4-1.9 3.7 1.5v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="3" />
      <path d="M3.5 10h17M8 3v3.5M16 3v3.5" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3.5 13.6 9l5.4 1.6-5.4 1.6L12 17.5l-1.6-5.3L5 10.6 10.4 9 12 3.5Z" />
      <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
    </>
  ),
  check: <path d="m4.5 12.5 4.5 4.5 10-10" />,
  arrow: <path d="M19 12H5m6-6-6 6 6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.8 7.2h.01" />
    </>
  ),
  telegram: <path d="M21 4 3 11l5 2 2 5 3-4 5 2 3-12Z" />,
  whatsapp: (
    <>
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7Z" />
      <path d="M9 8.5c0 3.2 2.3 5.5 5.5 5.5" />
    </>
  ),
  heart: (
    <path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.2 4.5 4.5 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M16 5.2A3.4 3.4 0 0 1 16 11.6M17.5 15.2c1.9.5 3 2 3 4.8" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.8 13.8-1.3 6.7 4.5-2.4 4.5 2.4-1.3-6.7" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
