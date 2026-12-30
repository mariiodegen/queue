import { useId, type SVGProps } from "react";
import { cn } from "../../lib/cn";

type GraphicProps = SVGProps<SVGSVGElement>;
type IllustrationProps = SVGProps<SVGSVGElement> & { size?: number | string };

/** Ticket silhouette with side notches and a Q punched out in true negative space. */
const TICKET_PATH =
  "M8 4h16a6 6 0 0 1 6 6v2.5a3.5 3.5 0 0 0 0 7V22a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6v-2.5a3.5 3.5 0 0 0 0-7V10a6 6 0 0 1 6-6Z";

/** The Ticket-Q monogram embedded in another SVG, with a locally scoped mask. */
function EmbeddedLogoMark({
  id,
  x,
  y,
  size,
  fill,
  cutout = "black",
}: {
  id: string;
  x: number;
  y: number;
  size: number;
  fill: string;
  cutout?: string;
}) {
  const scale = size / 32;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <mask id={id}>
        <rect width="32" height="32" fill="white" />
        <circle cx="14" cy="15" r="6" fill={cutout} stroke={cutout} strokeWidth="3.4" />
        <path
          d="m18.2 19.2 5.3 5.3"
          stroke={cutout}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </mask>
      <path d={TICKET_PATH} fill={fill} mask={`url(#${id})`} />
    </g>
  );
}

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
      <EmbeddedLogoMark
        id={maskId}
        x={0}
        y={0}
        size={32}
        fill="currentColor"
      />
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
  const markId = `ql-hero-${useId().replace(/:/g, "")}`;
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
      <circle cx="344" cy="140" r="10" fill="var(--accent)" className="hero-screen-glow" />
      <circle cx="344" cy="140" r="6" fill="var(--accent)" className="hero-screen-dot" />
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
      <g className="hero-ticket" transform="rotate(-5 358 84)">
        <rect x="322" y="64" width="72" height="40" rx="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.5" />
        <path d="M358 64v40" stroke="var(--on-accent)" strokeWidth="1.25" strokeDasharray="3 3" />
        <EmbeddedLogoMark
          id={markId}
          x={329}
          y={69}
          size={30}
          fill="var(--on-accent)"
          cutout="var(--accent)"
        />
        <text x="376" y="89" textAnchor="middle" fontFamily="'Space Mono', monospace" fontSize="11" fontWeight="700" fill="var(--on-accent)">
          01
        </text>
      </g>

      {/* queue direction floor marks */}
      <path
        className="hero-path"
        d="M90 292h180"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <path d="m260 286 10 6-10 6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* three people in line, front person stepping forward */}
      <g className="hero-person hero-person--3"><Person x={76} y={200} scale={0.9} accent={false} /></g>
      <g className="hero-person hero-person--2"><Person x={146} y={200} scale={0.95} accent={false} /></g>
      <g className="hero-person hero-person--1">
        <Person x={220} y={196} scale={1} accent />
        <g className="hero-tag" transform="rotate(7 244 172)">
          <rect x="222" y="156" width="44" height="30" rx="4" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x="244" y="176" textAnchor="middle" fontFamily="'Space Mono', monospace" fontSize="14" fontWeight="700" fill="var(--accent)">
            #04
          </text>
        </g>
      </g>

      {/* small decorative spark marks */}
      <g className="hero-spark hero-spark--1">
        <path d="M52 68v12M46 74h12" stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round" />
      </g>
      <circle cx="112" cy="52" r="3" fill="var(--highlight)" className="hero-spark hero-spark--2" />
      <g className="hero-spark hero-spark--3">
        <path d="M270 48l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="var(--highlight)" />
      </g>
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

/** Vector phone + ticket preview for the "Your place, live" landing section. */
export function QueueTicketPreview({ className, ...rest }: GraphicProps) {
  const mono = "'Space Mono', monospace";
  const markId = `ql-ticket-${useId().replace(/:/g, "")}`;

  /** One animated view of the ticket's position, label and wait estimate. */
  const stage = (index: number, label: string, position: string, wait: string) => (
    <g className={`ticket-stage-${index}`}>
      <text x="56" y="182" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="2" fill="var(--ink-muted)">
        {label}
      </text>
      <text x="56" y="224" fontFamily={mono} fontSize="48" fontWeight="700" letterSpacing="-3" fill="var(--accent)">
        {position}
      </text>
      <text x="188" y="218" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="1" fill="var(--ink-muted)">
        {wait}
      </text>
    </g>
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 420"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <rect x="24" y="16" width="284" height="392" rx="26" fill="var(--line)" />
      <rect x="12" y="6" width="284" height="392" rx="26" fill="var(--card)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="24" y="20" width="260" height="364" rx="16" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
      <path d="M128 30h52" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />

      {/* app bar */}
      <rect x="40" y="40" width="22" height="22" rx="5" fill="var(--accent)" />
      <EmbeddedLogoMark
        id={markId}
        x={41}
        y={41}
        size={20}
        fill="var(--on-accent)"
        cutout="var(--accent)"
      />
      <text x="68" y="54" fontFamily={mono} fontSize="11" fontWeight="700" letterSpacing="2" fill="var(--ink)">
        Q-LINE
      </text>
      <circle cx="266" cy="50" r="6" fill="var(--line)" />

      {/* ticket */}
      <g className="ticket-float">
        <rect x="40" y="74" width="228" height="240" rx="12" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.5" />
        <rect x="56" y="90" width="64" height="20" rx="4" fill="var(--accent)" />
        <text x="65" y="104" fontFamily={mono} fontSize="8" fontWeight="700" letterSpacing="1" fill="var(--on-accent)">
          BARBER
        </text>
        <text x="56" y="136" fontSize="18" fontWeight="800" letterSpacing="-0.02em" fill="var(--ink)">
          The Razor&apos;s Edge
        </text>
        <text x="56" y="154" fontSize="10" fontWeight="500" fill="var(--ink-muted)">
          Downtown · Main St
        </text>

        {stage(1, "YOUR PLACE", "#03", "~12 MIN")}
        {stage(2, "NEXT UP", "#02", "~6 MIN")}
        {stage(3, "YOU'RE UP", "#01", "NOW")}
        <g className="ticket-stage-4">
          <text x="56" y="182" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="2" fill="var(--success)">
            ALL DONE
          </text>
          <circle cx="80" cy="206" r="22" fill="var(--success)" />
          <path d="m70 206 7 7 13-14" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="188" y="218" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="1" fill="var(--success)">
            SERVED
          </text>
        </g>

        {/* perforation + side notches */}
        <path d="M48 234h212" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="4 5" />
        <circle cx="40" cy="234" r="9" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
        <circle cx="268" cy="234" r="9" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />

        {/* status timeline: joined -> next up -> served */}
        <path d="M70 266h180" stroke="var(--line)" strokeWidth="2" />
        <path d="M70 266h180" stroke="var(--accent)" strokeWidth="2" className="ticket-progress" />
        <circle cx="70" cy="266" r="7" fill="var(--accent)" />
        <g className="ticket-active-dot">
          <circle cx="70" cy="266" r="11" fill="var(--accent)" className="ticket-dot-glow" />
          <circle cx="70" cy="266" r="7" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
        </g>
        <circle cx="250" cy="266" r="7" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
        <text x="70" y="290" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" letterSpacing="1" className="ticket-status-1">
          JOINED
        </text>
        <text x="160" y="290" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" letterSpacing="1" className="ticket-status-2">
          NEXT UP
        </text>
        <text x="250" y="290" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" letterSpacing="1" className="ticket-status-3">
          SERVED
        </text>
      </g>

      <text x="154" y="356" textAnchor="middle" fontFamily={mono} fontSize="9" letterSpacing="1" fill="var(--ink-muted)">
        Show this at the counter
      </text>
    </svg>
  );
}

/** Vector dashboard preview for the "For businesses" landing section. */
export function AdminPreview({ className, ...rest }: GraphicProps) {
  const mono = "'Space Mono', monospace";
  const markId = `ql-admin-${useId().replace(/:/g, "")}`;

  const waitlistRows = [
    { num: "#3", name: "Alex Rivera", time: "10:24" },
    { num: "#4", name: "Sam Patel", time: "10:27" },
    { num: "#5", name: "Jordan Lee", time: "10:31" },
  ];
  const shiftedRows = [
    { num: "#4", name: "Sam Patel", time: "10:27" },
    { num: "#5", name: "Jordan Lee", time: "10:31" },
    { num: "#6", name: "Casey Kim", time: "10:35" },
  ];

  const renderRows = (rows: typeof waitlistRows, nextIndex: number | null) =>
    rows.map((row, i) => {
      const y = 110 + i * 52;
      const next = i === nextIndex;
      return (
        <g key={row.num}>
          <rect
            x="222"
            y={y}
            width="196"
            height="44"
            rx="8"
            fill={next ? "var(--card)" : "var(--surface)"}
            stroke={next ? "var(--accent)" : "var(--line)"}
            strokeOpacity={next ? 0.35 : 1}
          />
          <rect x="232" y={y + 8} width="28" height="28" rx="6" fill="var(--card)" stroke="var(--line)" />
          <text x="246" y={y + 26} textAnchor="middle" fontFamily={mono} fontSize="10" fontWeight="700" fill="var(--ink)">
            {row.num}
          </text>
          <text x="270" y={y + 20} fontSize="12" fontWeight="700" fill="var(--ink)">
            {row.name}
          </text>
          <text x="270" y={y + 34} fontFamily={mono} fontSize="8" fill="var(--ink-muted)">
            {row.time}
          </text>
          {next && <circle cx="404" cy={y + 22} r="3" fill="var(--accent)" className="admin-next-dot" />}
        </g>
      );
    });

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 460 320"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <rect x="18" y="16" width="430" height="288" rx="14" fill="var(--line)" />
      <rect x="8" y="6" width="430" height="288" rx="14" fill="var(--card)" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="24" y="20" width="22" height="22" rx="5" fill="var(--accent)" />
      <EmbeddedLogoMark
        id={markId}
        x={25}
        y={21}
        size={20}
        fill="var(--on-accent)"
        cutout="var(--accent)"
      />
      <text x="52" y="34" fontFamily={mono} fontSize="10" fontWeight="700" letterSpacing="1.5" fill="var(--ink)">
        THE RAZOR&apos;S EDGE
      </text>
      <g className="admin-live">
        <rect x="362" y="20" width="56" height="20" rx="10" fill="var(--success)" fillOpacity="0.14" />
        <circle cx="372" cy="30" r="2.5" fill="var(--success)" />
        <text x="394" y="34" textAnchor="middle" fontFamily={mono} fontSize="8" fontWeight="700" letterSpacing="1.5" fill="var(--success)">
          LIVE
        </text>
      </g>
      <path d="M8 54h430" stroke="var(--line)" strokeWidth="1.5" />

      {/* Now serving */}
      <rect x="22" y="70" width="180" height="208" rx="10" fill="var(--ink)" />

      {/* Stage A: finish Maya's session */}
      <g className="admin-stage-a">
        <text x="38" y="96" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="2" fill="var(--canvas)" fillOpacity="0.6">
          NOW SERVING
        </text>
        <text x="38" y="140" fontFamily={mono} fontSize="38" fontWeight="700" letterSpacing="-2" fill="var(--accent)">
          #02
        </text>
        <text x="38" y="170" fontSize="17" fontWeight="800" letterSpacing="-0.02em" fill="var(--canvas)">
          Maya Chen
        </text>
        <text x="38" y="190" fontFamily={mono} fontSize="9" letterSpacing="1" fill="var(--canvas)" fillOpacity="0.55">
          Started 10:18
        </text>
        <g className="admin-btn-press">
          <rect x="38" y="222" width="148" height="38" rx="8" fill="var(--success)" />
          <text x="112" y="245" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="1" fill="white">
            FINISH SESSION
          </text>
        </g>
        <circle cx="112" cy="241" r="8" fill="var(--success)" className="admin-tap-ripple admin-tap-ripple--finish" />
      </g>

      {/* Stage B: counter clear, call next customer */}
      <g className="admin-stage-b">
        <text x="38" y="96" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="2" fill="var(--canvas)" fillOpacity="0.6">
          NOW SERVING
        </text>
        <text x="38" y="142" fontSize="20" fontWeight="800" letterSpacing="-0.02em" fill="var(--canvas)">
          Counter is clear
        </text>
        <text x="38" y="166" fontFamily={mono} fontSize="9" letterSpacing="1" fill="var(--canvas)" fillOpacity="0.55">
          Alex Rivera is next up
        </text>
        <g className="admin-btn-press-next">
          <rect x="38" y="222" width="148" height="38" rx="8" fill="var(--accent)" />
          <text x="112" y="245" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="1" fill="var(--on-accent)">
            CALL NEXT
          </text>
        </g>
        <circle cx="112" cy="241" r="8" fill="var(--accent)" className="admin-tap-ripple admin-tap-ripple--next" />
      </g>

      {/* Stage C: Alex promoted, waitlist shifted up */}
      <g className="admin-stage-c">
        <text x="38" y="96" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="2" fill="var(--canvas)" fillOpacity="0.6">
          NOW SERVING
        </text>
        <text x="38" y="140" fontFamily={mono} fontSize="38" fontWeight="700" letterSpacing="-2" fill="var(--accent)">
          #03
        </text>
        <text x="38" y="170" fontSize="17" fontWeight="800" letterSpacing="-0.02em" fill="var(--canvas)">
          Alex Rivera
        </text>
        <text x="38" y="190" fontFamily={mono} fontSize="9" letterSpacing="1" fill="var(--canvas)" fillOpacity="0.55">
          Started 10:28
        </text>
        <rect x="38" y="222" width="148" height="38" rx="8" fill="var(--success)" />
        <text x="112" y="245" textAnchor="middle" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="1" fill="white">
          FINISH SESSION
        </text>
      </g>

      {/* Upcoming waitlist */}
      <text x="222" y="96" fontFamily={mono} fontSize="9" fontWeight="700" letterSpacing="2" fill="var(--ink-muted)">
        UPCOMING WAITLIST
      </text>
      <g className="admin-waitlist-a">{renderRows(waitlistRows, 0)}</g>
      <g className="admin-waitlist-b">{renderRows(waitlistRows, 0)}</g>
      <g className="admin-waitlist-c">{renderRows(shiftedRows, null)}</g>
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
