import { Users, Clock, Play, CheckCircle, Ticket } from "./icons";
import { toast } from "sonner";
import { estimateWaitMinutes } from "../lib/wait";
import { errorMessage } from "../lib/errorMessage";
import { Badge, Button } from "./ui";
import { PageError, PageLoader } from "./PageStates";
import type { ShopRow } from "../types/database.types";
import {
  useCallNextMutation,
  useFinishSessionMutation,
  useGetShopQueueQuery,
} from "../store/api";

const timeLabel = (iso: string) =>
  new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const ShopAdminDashboard = ({ shop }: { shop: ShopRow }) => {
  const { data: queueData, isLoading, error, refetch } = useGetShopQueueQuery(shop.id);
  const [callNext, { isLoading: calling }] = useCallNextMutation();
  const [finishSession, { isLoading: finishing }] = useFinishSessionMutation();

  const currentCustomer = queueData?.serving ?? null;
  const queue = queueData?.waiting ?? [];
  const busy = calling || finishing;

  const handleNextCustomer = async () => {
    if (queue.length === 0 || busy) return;
    try {
      await callNext(shop.id).unwrap();
    } catch (err) {
      toast.error("Couldn't call the next customer", {
        description: errorMessage(err),
      });
    }
  };

  const handleFinishSession = async () => {
    if (!currentCustomer || busy) return;
    try {
      await finishSession(shop.id).unwrap();
    } catch (err) {
      toast.error("Couldn't finish the session", {
        description: errorMessage(err),
      });
    }
  };

  if (isLoading) return <PageLoader label="Loading queue…" />;

  if (error)
    return (
      <PageError
        title="Couldn't load the queue"
        message={errorMessage(error)}
        onRetry={() => void refetch()}
      />
    );

  const stats = [
    { label: "Waiting", value: String(queue.length), Icon: Users },
    {
      label: "Est. wait",
      value: `${estimateWaitMinutes(queue.length)}m`,
      Icon: Clock,
    },
    {
      label: "Total in line",
      value: String(queue.length + (currentCustomer ? 1 : 0)),
      Icon: Ticket,
    },
  ];

  return (
    <div className="space-y-10 max-w-5xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {stats.map(({ label, value, Icon }) => (
          <div
            key={label}
            className="bg-card border border-line rounded-xl p-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <p className="font-mono text-[11px] font-bold text-ink-muted uppercase tracking-[0.2em]">
                {label}
              </p>
              <span className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center text-ink-muted">
                <Icon size={16} />
              </span>
            </div>
            <p className="text-4xl font-mono font-bold text-ink leading-none">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Primary "Now serving" action card */}
      <section className="bg-ink text-canvas rounded-xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] font-bold text-accent">
              Now serving
            </p>
            {currentCustomer && (
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-bold px-2 py-1 rounded bg-success text-white">
                Live
              </span>
            )}
          </div>

          {currentCustomer ? (
            <>
              <p className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                {currentCustomer.customer_name || "Guest"}
              </p>
              <p className="text-canvas/60 font-mono text-xs mt-2">
                Started at {timeLabel(currentCustomer.created_at)}
              </p>
            </>
          ) : (
            <>
              <p className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Counter is clear
              </p>
              <p className="text-canvas/60 font-medium text-sm mt-2">
                {queue.length > 0
                  ? "Call the next person in line when you're ready."
                  : "Waiting for the next customer to join."}
              </p>
            </>
          )}
        </div>

        <div className="shrink-0">
          {currentCustomer ? (
            <button
              onClick={handleFinishSession}
              disabled={busy}
              className="w-full md:w-auto bg-success text-white px-7 py-4 rounded-lg font-mono text-xs uppercase tracking-[0.16em] font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <CheckCircle size={16} /> Finish session
            </button>
          ) : (
            <Button
              onClick={handleNextCustomer}
              disabled={queue.length === 0 || busy}
              size="lg"
            >
              <Play size={15} /> Call next customer
            </Button>
          )}
        </div>
      </section>

      {/* Restructured waitlist */}
      <section className="bg-card border border-line rounded-xl overflow-hidden">
        <div className="p-6 border-b border-line flex flex-wrap justify-between items-center gap-4">
          <div>
            <h2 className="font-extrabold text-lg tracking-tight text-ink">
              Upcoming waitlist
            </h2>
            <p className="text-ink-muted text-xs font-medium mt-1">
              {queue.length > 0 ? "In order of arrival" : "Nothing queued right now"}
            </p>
          </div>
          <Badge variant={queue.length > 0 ? "success" : "outline"}>
            {queue.length} waiting
          </Badge>
        </div>

        <ul className="divide-y divide-line">
          {queue.length > 0 ? (
            queue.map((customer, index) => (
              <li
                key={customer.id}
                className="px-6 py-5 flex items-center justify-between gap-4 hover:bg-surface/60 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 shrink-0 border border-line bg-surface rounded-lg flex items-center justify-center font-mono font-bold text-sm text-ink">
                    #{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-bold text-ink truncate">
                      {customer.customer_name || "Guest"}
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted">
                      Joined at {timeLabel(customer.created_at)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {index === 0 && !currentCustomer && (
                    <Badge variant="accent">Next up</Badge>
                  )}
                  <Ticket size={18} className="text-line" />
                </div>
              </li>
            ))
          ) : (
            <li className="p-12 text-center text-ink-muted font-medium">
              Waitlist is empty.
            </li>
          )}
        </ul>
      </section>
    </div>
  );
};

export default ShopAdminDashboard;
