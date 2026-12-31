import type { ReactNode } from "react";

export type IconName =
  | "instagram"
  | "whatsapp"
  | "phone"
  | "pin"
  | "menu"
  | "close"
  | "search"
  | "eye"
  | "eye-off"
  | "pencil"
  | "trash"
  | "plus"
  | "arrow"
  | "check"
  | "sparkle"
  | "logout"
  | "dashboard"
  | "box"
  | "tag"
  | "layers"
  | "image"
  | "file"
  | "settings"
  | "upload"
  | "user"
  | "heart"
  | "hanger"
  | "clock"
  | "external"
  | "clipboard";

const PATHS: Record<IconName, ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 7.9 19.4L3 21z" />
      <path d="M9.2 8.6c-.5 3.3 2.9 6.7 6.2 6.2l.9-1.5-1.9-1.1-.9.8a4.4 4.4 0 0 1-2.1-2.100l.8-.9-1.1-1.9-1.9.5z" />
    </>
  ),
  phone: (
    <path d="M5 4h3.500l1.5 4-2 1.500a11 11 0 0 0 5.5 5.500l1.5-2 4 1.500V18a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.500A7 7 0 0 0 5 9.500C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.6-6.5 10-6.500S22 12 22 12s-3.6 6.5-10 6.500S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  "eye-off": (
    <>
      <path d="M4 4l16 16" />
      <path d="M9.5 5.900A10 10 0 0 1 12 5.500c6.4 0 10 6.5 10 6.500a17 17 0 0 1-3 3.700M6.2 7.300A16 16 0 0 0 2 12s3.6 6.5 10 6.500a9.5 9.5 0 0 0 4-.900" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20l1-4.500L16.5 4l3.5 3.500L8.5 19 4 20z" />
      <path d="M14 6.500l3.5 3.5" />
    </>
  ),
  trash: <path d="M4 7h16M9 7V4.500h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12.500l4.5 4.500L19 7.5" />,
  sparkle: (
    <path d="M12 3l1.8 5.200L19 10l-5.2 1.800L12 17l-1.8-5.200L5 10l5.2-1.800L12 3zM19 16l.7 2.300L22 19l-2.3.700L19 22l-.700-2.300L16 19l2.3-.700L19 16z" />
  ),
  logout: <path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9" />,
  dashboard: (
    <>
      <rect x="3.5" y="3.5" width="7" height="8" rx="1" />
      <rect x="13.5" y="3.5" width="7" height="5" rx="1" />
      <rect x="13.5" y="11.5" width="7" height="9" rx="1" />
      <rect x="3.5" y="14.5" width="7" height="6" rx="1" />
    </>
  ),
  box: (
    <path d="M3.5 7.500L12 3l8.5 4.500v9L12 21l-8.5-4.500v-9zM3.5 7.500L12 12l8.5-4.500M12 12v9" />
  ),
  tag: (
    <>
      <path d="M3.5 12.500v-9h9l8 8-9 9-8-8z" />
      <circle cx="8" cy="8" r="1.3" />
    </>
  ),
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 12.500l9 5 9-5M3 16.500l9 5 9-5" />,
  image: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <circle cx="8.5" cy="10" r="1.6" />
      <path d="M3.5 17l5-4.5 4 3.5 3-2.5 5 4" />
    </>
  ),
  file: <path d="M6 3h8l4 4v14H6V3zM14 3v4h4M9 12h6M9 16h6" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.500v3M12 18.500v3M2.5 12h3M18.5 12h3M5.3 5.300l2.1 2.100M16.6 16.600l2.1 2.100M5.3 18.700l2.1-2.100M16.6 7.400l2.1-2.1" />
    </>
  ),
  upload: <path d="M12 16V4M7 9l5-5 5 5M4 17v3h16v-3" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4.5 4.5-6 8-6s7 1.5 8 6" />
    </>
  ),
  heart: (
    <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.5 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
  ),
  hanger: <path d="M12 8.500a2.2 2.2 0 1 0-2.2-2.200M12 8.500v2l9 6.500v2H3v-2l9-6.5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.500V12l3 2" />
    </>
  ),
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />,
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4" />
    </>
  ),
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const hasSize = /\b(?:h|w|size)-/.test(className);
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${hasSize ? "" : "h-5 w-5 "}shrink-0 ${className}`.trim()}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
