import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";
import { MapPin, LogOut, Ticket } from "../components/icons";
import { EmptyTicketIllustration } from "../components/graphics";
import { toast } from "sonner";
import { Badge, EmptyState, TicketCard } from "../components/ui";
import { PageError, PageLoader } from "../components/PageStates";
import { useSessionReady } from "../lib/session-context";
import { errorMessage } from "../lib/errorMessage";
import {
  useCancelBookingMutation,
  useGetMyBookingsQuery,
} from "../store/api";

const MyQueue: React.FC = () => {
  const { user } = useUser();
  const ready = useSessionReady();
  const { data: bookings = [], isLoading, error, refetch } = useGetMyBookingsQuery(
    user?.id ?? "",
    { skip: !user || !ready },
  );
  const [cancelBooking] = useCancelBookingMutation();
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const leaveQueue = (bookingId: string) => {
    toast.warning("Leave this line?", {
      description: "You'll lose your place in line and have to join again.",
      duration: 8000,
      action: {
        label: "Leave",
        onClick: async () => {
          setCancellingId(bookingId);
          try {
            await cancelBooking(bookingId).unwrap();
            toast.success("You left the line");
          } catch (err) {
            toast.error("Couldn't leave the queue", {
              description: errorMessage(err),
            });
          } finally {
            setCancellingId(null);
          }
        },
      },
    });
  };

  if (isLoading || !ready) return <PageLoader label="Updating your tickets…" />;

  if (error)
    return (
      <PageError
        title="Couldn't load your tickets"
        message={errorMessage(error)}
        onRetry={() => void refetch()}
      />
    );

  if (bookings.length === 0)
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <EmptyState
          icon={<EmptyTicketIllustration className="w-40" />}
          title="Empty handed?"
          description="You haven't joined any queues yet."
          action={
            <Link
              to="/explore"
              className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-accent text-on-accent font-mono text-xs uppercase tracking-[0.14em] font-bold hover:bg-accent-hover transition-colors"
            >
              Find a shop
            </Link>
          }
        />
      </div>
    );

  return (
    <div className="container-page py-16 md:py-24">
      <div className="max-w-lg mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="font-mono text-[10px] font-bold text-accent uppercase tracking-[0.3em] mb-3">
              Live status
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight leading-none text-ink">
              Your queue
            </h1>
          </div>
          <div className="bg-ink text-canvas w-10 h-10 flex items-center justify-center rounded-lg font-mono font-bold text-lg">
            {bookings.length}
          </div>
        </div>

        <div className="space-y-10">
          {bookings.map((ticket) => (
            <TicketCard
              key={ticket.id}
              tear={
                <div className="px-6 py-4 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[9px] text-ink-muted uppercase tracking-[0.2em]">
                      Status
                    </p>
                    <Badge
                      variant={ticket.status === "serving" ? "success" : "outline"}
                      className="mt-1"
                    >
                      {ticket.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] text-ink-muted uppercase tracking-[0.2em]">
                      Entry time
                    </p>
                    <p className="font-mono font-bold text-sm text-ink">
                      {new Date(ticket.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => leaveQueue(ticket.id)}
                    disabled={cancellingId === ticket.id}
                    className="flex items-center gap-1.5 text-ink-muted hover:text-accent font-mono text-[10px] uppercase tracking-[0.14em] font-bold transition-colors disabled:opacity-50"
                  >
                    <LogOut size={13} /> Cancel
                  </button>
                </div>
              }
            >
              <div className="px-6 pt-6 pb-2 flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-extrabold text-ink uppercase tracking-tight leading-tight">
                    {ticket.shops?.name}
                  </h2>
                  <p className="text-ink-muted font-medium flex items-center gap-1 text-xs mt-1.5">
                    <MapPin size={12} className="text-accent" />{" "}
                    {ticket.shops?.location}
                  </p>
                </div>
                <Ticket
                  className="text-line group-hover:text-accent transition-colors"
                  size={26}
                />
              </div>

              <div className="py-6 text-center">
                <span className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.25em]">
                  Queue position
                </span>
                <div className="relative inline-block">
                  <h3 className="text-[6.5rem] font-mono font-bold leading-none text-ink tracking-tighter">
                    {ticket.position ? `#${ticket.position}` : "—"}
                  </h3>
                  {ticket.status === "serving" && (
                    <div className="absolute top-3 -right-12 bg-success text-white font-mono text-[9px] px-2 py-1 rounded font-bold uppercase tracking-wider animate-bounce">
                      Go now
                    </div>
                  )}
                </div>
              </div>
            </TicketCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyQueue;
