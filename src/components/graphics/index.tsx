import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";

type GraphicProps = SVGProps<SVGSVGElement>;
type IllustrationProps = SVGProps<SVGSVGElement> & { size?: number | string };

/** Ticket silhouette with side notches and a Q punched out in true negative space. */
const TICKET_PATH =
  "M8 4h16a6 6 0 0 1 6 6v2.5a3.5 3.5 0 0 0 0 7V22a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6v-2.5a3.5 3.5 0 0 0 0-7V10a6 6 0 0 1 6-6Z";

/** Custom Ticket-Q mark used in the navbar, footer, auth pages and boot splash. */
export function LogoMark({ size = 24, className, ...rest }: IllustrationProps) {
  const maskId = `ql-logo-${useId().replace(/:/g, "")}`;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <mask id={maskId}>
        <rect width="32" height="32" fill="white" />
        <circle cx="14" cy="15" r="6" stroke="black" strokeWidth="3.4" />
        <path
          d="m18.2 19.2 5.3 5.3"
          stroke="black"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </mask>
      <path d={TICKET_PATH} fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}

/** Logo mark + wordmark lockup for headers and auth pages. */
export function Logo({
  size = 22,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="bg-accent text-on-accent p-1.5 rounded-md flex items-center justify-center">
        <LogoMark size={size} />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-ink">
        Q-LINE
      </span>
    </span>
  );
}

/**
 * Hero illustration: a line of people shuffling toward a service counter,
 * with a hanging ticket and directional line — all in the app's palette.
 */
export function QueueIllustration({ className, ...rest }: GraphicProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 460 340"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* subtle backdrop grid */}
      <path
        d="M20 20h420v300H20z"
        stroke="var(--line)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <path d="M40 272h380" stroke="var(--ink)" strokeWidth="1.5" />

      {/* service counter / booth */}
      <rect x="306" y="96" width="104" height="176" rx="8" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="320" y="112" width="76" height="58" rx="4" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M358 112v58" stroke="var(--line)" strokeWidth="1.25" />
      <circle cx="344" cy="140" r="6" fill="var(--accent)" />
      <path d="M336 196h44M336 208h32M336 220h40" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      <rect x="292" y="252" width="132" height="20" rx="4" fill="var(--ink)" />
      <text
        x="358"
        y="266"
        textAnchor="middle"
        fontFamily="'Space Mono', monospace"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2"
        fill="var(--canvas)"
      >
        COUNTER
      </text>

      {/* hanging ticket above counter */}
      <path d="M358 20v44" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(-5 358 84)">
        <rect x="322" y="64" width="72" height="40" rx="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.5" />
        <path d="M358 64v40" stroke="var(--on-accent)" strokeWidth="1.25" strokeDasharray="3 3" />
        <text x="340" y="89" textAnchor="middle" fontFamily="'Space Mono', monospace" fontSize="11" fontWeight="700" fill="var(--on-accent)">
          Q
        </text>
        <circle cx="376" cy="84" r="5" fill="var(--on-accent)" />
      </g>

      {/* queue direction floor marks */}
      <path d="M90 292h180" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
      <path d="m260 286 10 6-10 6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* three people in line, front person stepping forward */}
      <Person x={76} y={200} scale={0.9} accent={false} />
      <Person x={146} y={200} scale={0.95} accent={false} />
      <Person x={220} y={196} scale={1} accent />

      {/* number tag on front person */}
      <g transform="rotate(7 244 172)">
        <rect x="222" y="156" width="44" height="30" rx="4" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.5" />
        <text x="244" y="176" textAnchor="middle" fontFamily="'Space Mono', monospace" fontSize="14" fontWeight="700" fill="var(--accent)">
          #04
        </text>
      </g>

      {/* small decorative spark marks */}
      <path d="M52 68v12M46 74h12" stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="112" cy="52" r="3" fill="var(--highlight)" />
      <path d="M270 48l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="var(--highlight)" />
    </svg>
  );
}

function Person({ x, y, scale = 1, accent = false }: { x: number; y: number; scale?: number; accent?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* shadow */}
      <ellipse cx="24" cy="76" rx="22" ry="4" fill="var(--line)" />
      {/* legs */}
      <path d="M17 54v20M31 54v20" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
      {/* body */}
      <path
        d="M12 54V38a12 12 0 0 1 24 0v16H12Z"
        fill={accent ? "var(--accent)" : "var(--card)"}
        stroke="var(--ink)"
        strokeWidth="2"
      />
      {/* arms */}
      <path d="M12 40 6 52M36 40l6 8" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
      {/* head */}
      <circle cx="24" cy="21" r="10" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M17 17c2-6 12-7 14 0" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

/** Empty ticket illustration for empty states and 404. */
export function EmptyTicketIllustration({ className, ...rest }: GraphicProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 120"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <g transform="rotate(-6 80 60)">
        <rect x="18" y="24" width="124" height="72" rx="8" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M104 24v72" stroke="var(--line)" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="18" cy="60" r="9" fill="var(--canvas)" stroke="var(--ink)" strokeWidth="2" />
        <circle cx="142" cy="60" r="9" fill="var(--canvas)" stroke="var(--ink)" strokeWidth="2" />
        <path d="M36 46h52M36 58h36M36 70h44" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="122" cy="52" r="8" stroke="var(--accent)" strokeWidth="2" />
        <path d="M122 47v5l3 2" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <path d="M112 75h20" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Vector people used by the QueueLoader. */
export function FigureGlyph({ className, ...rest }: GraphicProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <circle cx="16" cy="9" r="5" stroke="currentColor" strokeWidth="2" />
      <path d="M7 27v-4a9 9 0 0 1 18 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 20v4M28 20v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
