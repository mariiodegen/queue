import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Twitter, Facebook } from "./icons";
import { Barcode, LogoMark } from "./graphics";

const TICKER = [
  "Skip the line",
  "Join from anywhere",
  "Show up on time",
  "No paper tickets",
];

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="bg-ink text-canvas relative mt-24 overflow-hidden">
      {/* Perforated tear-off top edge */}
      <div className="relative h-4" aria-hidden>
        <div className="absolute inset-x-0 top-2 border-t border-dashed border-canvas/30" />
        <span className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-canvas" />
        <span className="absolute -top-4 right-6 w-8 h-8 rounded-full bg-canvas" />
      </div>

      {/* Ticker strip */}
      <div className="border-y border-canvas/15 py-3 overflow-hidden" aria-hidden>
        <div className="footer-ticker flex items-center gap-12 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/60">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-12">
              {TICKER.map((item) => (
                <span key={item} className="flex items-center gap-12">
                  {item}
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-end">
          {/* Oversized brand + compact links */}
          <div>
            <div className="flex items-center gap-2.5 mb-8">
              <span className="bg-accent text-on-accent p-1.5 rounded-md flex items-center justify-center">
                <LogoMark size={20} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-canvas/60">
                Digital tickets since {new Date().getFullYear()}
              </span>
            </div>

            <p className="text-[clamp(3.5rem,11vw,8.5rem)] font-extrabold tracking-tighter leading-[0.85] -ml-1">
              Q-LINE<span className="text-accent">.</span>
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[11px] uppercase tracking-[0.16em] font-bold">
              <Link to="/explore" className="text-canvas/70 hover:text-accent transition-colors">
                Explore
              </Link>
              <Link to="/my-queue" className="text-canvas/70 hover:text-accent transition-colors">
                My Queue
              </Link>
              <Link to="/login" className="text-canvas/70 hover:text-accent transition-colors">
                Sign in
              </Link>
              <div className="flex items-center gap-2">
                {[
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Facebook, label: "Facebook" },
                ].map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="p-2 border border-canvas/20 rounded-lg text-canvas/60 hover:text-canvas hover:border-accent transition-colors"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Detachable partner stub */}
          <div className="lg:border-l lg:border-dashed lg:border-canvas/30 lg:pl-14 max-w-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent font-bold mb-4">
              Admit one · Business
            </p>
            <h3 className="text-2xl font-extrabold tracking-tight leading-tight mb-3">
              Own a shop? Put your line online.
            </h3>
            <p className="text-canvas/60 text-sm font-medium leading-relaxed mb-7">
              Set up your counter in minutes. No hardware, no paper, no standing around.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-3 bg-canvas text-ink px-5 py-3.5 rounded-lg font-mono text-xs uppercase tracking-[0.14em] font-bold hover:bg-accent hover:text-on-accent transition-colors group"
            >
              Register your shop
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
            <div className="mt-10 flex items-end justify-between gap-6">
              <Barcode className="h-8 w-28 text-canvas/40" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/40">
                No. 002026
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-canvas/15 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-canvas/40">
          <span>© {currentYear} Q-LINE — All rights reserved</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Systems operational
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
