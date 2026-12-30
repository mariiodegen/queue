import { Link } from "react-router-dom";
import { ArrowRight, Clock, Smartphone, Zap, Ticket } from "../components/icons";
import {
  AdminPreview,
  QueueIllustration,
  QueueTicketPreview,
} from "../components/graphics";
import { buttonClasses } from "../components/ui";

const STEPS = [
  {
    num: "01",
    icon: Smartphone,
    title: "Find your shop",
    text: "Browse barbers, clinics, food spots and more near you.",
  },
  {
    num: "02",
    icon: Ticket,
    title: "Join in one tap",
    text: "Grab your place in line from wherever you are. No paper tickets.",
  },
  {
    num: "03",
    icon: Clock,
    title: "Show up on time",
    text: "Watch your position move live and arrive right when it's your turn.",
  },
];

const CATEGORIES = ["Barbers", "Clinics", "Laundromats", "Food spots", "More"];

const Home = () => {
  return (
    <div className="bg-canvas text-ink">
      <section className="pt-20 pb-24 md:pt-28 md:pb-28">
        <div className="container-page grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-muted font-bold mb-7">
              No more standing in line
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.95] mb-7">
              Stop waiting.
              <br />
              <span className="text-accent">Start living.</span>
            </h1>

            <p className="max-w-lg text-lg text-ink-muted font-medium mb-10 leading-relaxed">
              The digital queue for busy people. Join lines from your phone,
              track your place in real time, and show up exactly when it's your
              turn.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/explore" className={buttonClasses("primary", "lg")}>
                Find a shop <ArrowRight size={16} />
              </Link>
              <Link to="/admin" className={buttonClasses("outline", "lg")}>
                For business
              </Link>
            </div>
          </div>

          <div className="mt-14 md:mt-0">
            <QueueIllustration className="w-full h-auto" />
          </div>
        </div>
      </section>

      <div className="border-y border-line">
        <div className="container-page py-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-ink-muted font-bold mr-2">Made for</span>
          {CATEGORIES.map((category, i) => (
            <span key={category} className="flex items-center gap-3">
              <span className="font-bold text-ink">{category}</span>
              {i < CATEGORIES.length - 1 && (
                <span className="text-accent" aria-hidden>
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      <section className="py-24 md:py-32 bg-surface">
        <div className="container-page">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-bold mb-4">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-14 max-w-xl">
            Three steps. Zero standing around.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map(({ num, icon: Icon, title, text }) => (
              <div
                key={num}
                className="bg-card p-9 rounded-xl border border-line hover:border-ink transition-colors group"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-2xl font-bold text-ink-muted/50 group-hover:text-accent transition-colors">
                    {num}
                  </span>
                  <Icon
                    size={22}
                    className="text-ink-muted group-hover:text-accent transition-colors"
                  />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight mb-3 text-ink">
                  {title}
                </h3>
                <p className="text-ink-muted font-medium leading-relaxed text-sm">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-page grid md:grid-cols-2 gap-16 items-center">
          <div className="max-w-md">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-bold mb-4">
              Your place, live
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-5 text-ink">
              Know exactly when to show up.
            </h2>
            <p className="text-ink-muted font-medium leading-relaxed mb-9">
              Your ticket updates as the line moves. Wander the block, grab a
              coffee, or run an errand — you'll know the moment you're next.
            </p>
            <ul className="space-y-4">
              {[
                { icon: Zap, text: "Live position, always up to date" },
                { icon: Clock, text: "Honest wait estimate before you join" },
                { icon: Ticket, text: "One digital ticket, nothing to print" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg border border-line bg-surface flex items-center justify-center text-accent shrink-0">
                    <Icon size={15} />
                  </span>
                  <span className="font-medium text-sm text-ink">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-center md:justify-end">
            <QueueTicketPreview className="w-full max-w-sm h-auto" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-surface border-y border-line">
        <div className="container-page grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 flex justify-center md:justify-start">
            <AdminPreview className="w-full max-w-lg h-auto" />
          </div>

          <div className="order-1 md:order-2 max-w-md">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-bold mb-4">
              For businesses
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-5 text-ink">
              Your counter, organized.
            </h2>
            <p className="text-ink-muted font-medium leading-relaxed mb-9">
              Run your waitlist from any phone. Call the next customer, keep
              everyone's place straight, and let people browse while they wait.
            </p>
            <Link
              to="/admin"
              className={buttonClasses("outline", "md")}
            >
              Open your business hub <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-page">
          <div className="bg-card rounded-2xl p-12 md:p-20 text-center border border-line">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-bold mb-5">
              Ready when you are
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-ink mb-9">
              Ready to skip the line?
            </h2>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 bg-accent text-on-accent px-8 py-4 rounded-lg font-mono text-sm uppercase tracking-[0.16em] font-bold hover:bg-accent-hover transition-colors"
            >
              Find a shop <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
