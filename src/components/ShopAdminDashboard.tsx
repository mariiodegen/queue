import { Users, Clock, Play, CheckCircle } from "./icons";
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

  return (
    <div className="max-w-6xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex items-center gap-5">
          <img
            src={shop.image_url}
            className="w-16 h-16 rounded-lg object-cover border border-line"
            alt={shop.name}
          />
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink">
              {shop.name}
            </h1>
            <p className="text-ink-muted font-medium flex items-center gap-2 text-sm mt-1.5">
              <Badge variant="accent">{shop.category}</Badge>• {shop.location}
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-card px-5 py-3.5 rounded-lg border border-line flex items-center gap-3">
            <span className="bg-surface text-ink p-2 rounded">
              <Users size={16} />
            </span>
            <div>
              <p className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.16em]">
                Waiting
              </p>
              <p className="text-xl font-mono font-bold text-ink">
                {queue.length}
              </p>
            </div>
          </div>
          <div className="bg-card px-5 py-3.5 rounded-lg border border-line flex items-center gap-3">
            <span className="bg-surface text-ink p-2 rounded">
              <Clock size={16} />
            </span>
            <div>
              <p className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.16em]">
                Est. wait
              </p>
              <p className="text-xl font-mono font-bold text-ink">
                {estimateWaitMinutes(queue.length)}m
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-ink text-canvas p-8 rounded-xl border border-ink h-full">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-canvas/60 mb-6">
              Now serving
            </h3>
            {currentCustomer ? (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight">
                    {currentCustomer.customer_name || "Guest"}
                  </h2>
                  <p className="text-canvas/60 font-mono text-sm mt-2">
                    Started at{" "}
                    {new Date(currentCustomer.created_at).toLocaleTimeString(
                      [],
                      { hour: "2-digit", minute: "2-digit" },
                    )}
                  </p>
                </div>
                <button
                  onClick={handleFinishSession}
                  disabled={busy}
                  className="w-full bg-success text-white py-3.5 rounded-lg font-mono text-xs uppercase tracking-[0.16em] font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <CheckCircle size={16} /> Finish session
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-canvas/60">
                  <span className="w-10 h-10 rounded-lg bg-canvas/10 flex items-center justify-center">
                    <Play size={16} />
                  </span>
                  <p className="font-medium italic text-sm">
                    No one is being served
                  </p>
                </div>
                <Button
                  onClick={handleNextCustomer}
                  disabled={queue.length === 0 || busy}
                  className="w-full"
                >
                  Call next customer
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-card border border-line rounded-xl overflow-hidden">
            <div className="p-6 border-b border-line flex justify-between items-center">
              <h3 className="font-extrabold text-lg tracking-tight text-ink">
                Upcoming waitlist
              </h3>
              <Badge variant="success">Live</Badge>
            </div>
            <div className="divide-y divide-line">
              {queue.length > 0 ? (
                queue.map((customer, index) => (
                  <div
                    key={customer.id}
                    className="p-6 flex items-center justify-between hover:bg-surface/60 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 border border-line bg-surface rounded flex items-center justify-center font-mono font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-bold text-ink">
                          {customer.customer_name || "Guest"}
                        </p>
                        <p className="font-mono text-xs text-ink-muted">
                          Joined at{" "}
                          {new Date(customer.created_at).toLocaleTimeString(
                            [],
                            { hour: "2-digit", minute: "2-digit" },
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-ink-muted font-medium">
                  Waitlist is empty.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopAdminDashboard;
