import { useNavigate } from "react-router-dom";
import { ArrowRight, Clock, Smartphone, Zap, Ticket } from "../components/icons";
import { QueueIllustration } from "../components/graphics";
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

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-canvas text-ink">
      <section className="pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="container-page grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 border border-line text-ink-muted px-3 py-1.5 rounded mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-bold">
                Live queues, right now
              </span>
            </div>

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
              <button
                onClick={() => navigate("/explore")}
                className={buttonClasses("primary", "lg")}
              >
                Find a shop <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate("/login")}
                className={buttonClasses("outline", "lg")}
              >
                For business
              </button>
            </div>
          </div>

          <div className="hidden md:block">
            <QueueIllustration className="w-full h-auto" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-surface border-y border-line">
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
                  <Icon size={22} className="text-ink-muted group-hover:text-accent transition-colors" />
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
        <div className="container-page flex flex-col md:flex-row items-start justify-between gap-12">
          <div className="max-w-md">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight mb-5 text-ink">
              Built for places where lines get long.
            </h2>
            <p className="text-ink-muted font-medium leading-relaxed">
              Barbershops, clinics, laundromats, food joints — if people queue
              for it, Q-LINE runs it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto">
            {[
              { icon: Zap, label: "Real-time positions" },
              { icon: Smartphone, label: "One-tap joining" },
              { icon: Clock, label: "Accurate wait times" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 border border-line bg-card rounded-lg px-5 py-5"
              >
                <span className="text-accent">
                  <Icon size={18} />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-bold text-ink">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-page">
          <div className="bg-card rounded-2xl p-12 md:p-20 text-center border border-line relative overflow-hidden">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent font-bold mb-5">
              Ready when you are
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-ink mb-9">
              Ready to skip the line?
            </h2>
            <button
              onClick={() => navigate("/explore")}
              className="inline-flex items-center gap-2 bg-accent text-on-accent px-8 py-4 rounded-lg font-mono text-sm uppercase tracking-[0.16em] font-bold hover:bg-accent-hover transition-colors"
            >
              Get started now <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
