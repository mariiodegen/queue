import type { ReactNode, SVGProps } from "react";
import { cn } from "../../lib/cn";

export type IconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

function base(props: IconProps, children: ReactNode) {
  const { size = 24, className, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...rest}
    >
      {children}
    </svg>
  );
}

export const ArrowRight = (p: IconProps) =>
  base(p, <>
    <path d="M4 12h14" />
    <path d="m13 6 6 6-6 6" />
  </>);

export const ArrowLeft = (p: IconProps) =>
  base(p, <>
    <path d="M20 12H6" />
    <path d="m11 6-6 6 6 6" />
  </>);

export const ArrowUpRight = (p: IconProps) =>
  base(p, <>
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </>);

export const ArrowUp = (p: IconProps) =>
  base(p, <>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </>);

export const Menu = (p: IconProps) =>
  base(p, <>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </>);

export const X = (p: IconProps) =>
  base(p, <>
    <path d="M6 6 18 18M18 6 6 18" />
  </>);

export const Clock = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="12" r="8.25" />
    <path d="M12 7.5V12l3 1.75" />
  </>);

export const Smartphone = (p: IconProps) =>
  base(p, <>
    <rect x="7" y="3.25" width="10" height="17.5" rx="2.25" />
    <path d="M10.5 17h3" />
  </>);

export const Zap = (p: IconProps) =>
  base(p, <path d="M13 2.5 4.5 13.5H11l-1 8 9.5-12H13z" />);

export const Ticket = (p: IconProps) =>
  base(p, <>
    <path d="M3.5 8.5V6.5A1.5 1.5 0 0 1 5 5h14a1.5 1.5 0 0 1 1.5 1.5v2a2 2 0 0 0 0 4v2A1.5 1.5 0 0 1 19 16H5a1.5 1.5 0 0 1-1.5-1.5v-2a2 2 0 0 0 0-4Z" />
    <path d="M9 5v2.5M9 11v2M9 16.5V19" />
  </>);

export const Search = (p: IconProps) =>
  base(p, <>
    <circle cx="11" cy="11" r="6.25" />
    <path d="m16 16 4.25 4.25" />
  </>);

export const AlertTriangle = (p: IconProps) =>
  base(p, <>
    <path d="M10.4 4.5 2.9 18a1.5 1.5 0 0 0 1.3 2.25h15.6a1.5 1.5 0 0 0 1.3-2.25l-7.5-13.5a1.5 1.5 0 0 0-2.6 0Z" />
    <path d="M12 9v3.5" />
    <path d="M12 16h.01" />
  </>);

export const MapPin = (p: IconProps) =>
  base(p, <>
    <path d="M12 21s-6.5-5.1-6.5-10A6.5 6.5 0 1 1 18.5 11c0 4.9-6.5 10-6.5 10Z" />
    <circle cx="12" cy="10.5" r="2.5" />
  </>);

export const LogOut = (p: IconProps) =>
  base(p, <>
    <path d="M9 21H5.5A1.5 1.5 0 0 1 4 19.5v-15A1.5 1.5 0 0 1 5.5 3H9" />
    <path d="M16 16l4-4-4-4" />
    <path d="M20 12H9" />
  </>);

export const User = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1" />
  </>);

export const Users = (p: IconProps) =>
  base(p, <>
    <path d="M16.5 20v-1.25A3.25 3.25 0 0 0 13.25 15.5h-5.5a3.25 3.25 0 0 0-3.25 3.25V20" />
    <circle cx="10.5" cy="8.5" r="3.25" />
    <path d="M20.5 20v-1a3 3 0 0 0-2.25-2.9" />
    <path d="M14.5 5.35a3.25 3.25 0 0 1 0 6.3" />
  </>);

export const Moon = (p: IconProps) =>
  base(p, <path d="M14.5 3.5a7.5 7.5 0 1 0 6 10.5 6 6 0 1 1-6-10.5Z" />);

export const Sun = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="12" r="3.75" />
    <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.45 1.45M18.35 18.35l1.45 1.45M2.5 12h2M19.5 12h2M4.2 19.8l1.45-1.45M18.35 5.65l1.45-1.45" />
  </>);

export const Play = (p: IconProps) =>
  base(p, <path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none" />);

export const CheckCircle = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="12" r="8.25" />
    <path d="m8.5 12 2.5 2.5 4.75-5" />
  </>);

export const CheckCircle2 = CheckCircle;

export const Store = (p: IconProps) =>
  base(p, <>
    <path d="M3.5 9.5 5 4.5h14l1.5 5" />
    <path d="M3.5 9.5a2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 4.5 0 2.25 2.25 0 0 0 3.5 0" />
    <path d="M5 11.5V19.5h14v-8" />
    <path d="M9.5 19.5v-4.5h5v4.5" />
  </>);

export const Camera = (p: IconProps) =>
  base(p, <>
    <path d="M4 8.5h2l1.5-2.5h5L14 8.5h2A1.75 1.75 0 0 1 17.75 10.25v7A1.75 1.75 0 0 1 16 19H4a1.75 1.75 0 0 1-1.75-1.75v-7A1.75 1.75 0 0 1 4 8.5Z" />
    <circle cx="10" cy="13.25" r="2.75" />
    <path d="M20.25 7.5v3M18.75 9h3" />
  </>);

export const Info = (p: IconProps) =>
  base(p, <>
    <circle cx="12" cy="12" r="8.25" />
    <path d="M12 16v-4.5" />
    <path d="M12 8.25h.01" />
  </>);

export const LayoutDashboard = (p: IconProps) =>
  base(p, <>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.25" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.25" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.25" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.25" />
  </>);

export const Instagram = (p: IconProps) =>
  base(p, <>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
  </>);

export const Twitter = (p: IconProps) =>
  base(p, <path d="M3 4h5.1l3.24 4.72L15.5 4H19l-5.86 6.8L20 20h-5.1l-3.62-5.27L6.5 20H3l6.23-7.24z" />);

export const Facebook = (p: IconProps) =>
  base(p, <path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v3h3v8h3.5v-8H17l.5-3h-4V7.5a1 1 0 0 1 1-1H17z" />);
