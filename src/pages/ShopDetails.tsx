import { useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Clock, MapPin, Users, ArrowLeft } from "../components/icons";
import { EmptyTicketIllustration } from "../components/graphics";
import { supabase } from "../lib/supabaseClient";
import { useUser } from "@clerk/clerk-react";
import { toast } from "sonner";
import { Badge, Button } from "../components/ui";
import { PageLoader } from "../components/PageStates";
import { estimateWaitMinutes } from "../lib/wait";
import { useSessionReady } from "../lib/session-context";
import { errorMessage } from "../lib/errorMessage";
import { useGetShopQuery, useJoinQueueMutation } from "../store/api";

const ShopDetails = () => {
  const { user } = useUser();
  const ready = useSessionReady();
  const { id = "" } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;

  const { data: shop, isLoading, error } = useGetShopQuery(id, { skip: !id });
  const [joinQueue, { isLoading: isJoining }] = useJoinQueueMutation();

  useEffect(() => {
    if (error) {
      toast.error("Couldn't load the shop", {
        description: errorMessage(error),
      });
    }
  }, [error]);

  const handleJoinQueue = async () => {
    if (!user) {
      toast.info("Sign in to join the queue");
      navigate("/login");
      return;
    }
    if (!ready) {
      toast.info("Just a moment — finishing sign-in…");
      return;
    }

    try {
      const { data: existing } = await supabase
        .from("bookings")
        .select("id")
        .eq("user_id", user.id)
        .eq("shop_id", id)
        .in("status", ["waiting", "serving"])
        .maybeSingle();

      if (existing) {
        toast.warning("You're already in line for this shop");
        navigate("/my-queue");
        return;
      }

      await joinQueue({
        shopId: id,
        customerName: user.fullName || user.username,
      }).unwrap();

      toast.success("You're in line!", {
        description: "Track your place in line under My Queue.",
      });
      navigate("/my-queue");
    } catch (err) {
      toast.error("Could not join the queue", {
        description: errorMessage(err),
      });
    }
  };

  if (isLoading) return <PageLoader label="Loading shop…" />;

  if (!shop)
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <EmptyTicketIllustration className="w-44 mb-6" />
        <h1 className="text-3xl font-extrabold tracking-tight text-ink mb-2">
          Shop not found
        </h1>
        <p className="text-ink-muted font-medium mb-8">
          The shop you're looking for doesn't exist or was removed.
        </p>
        <Button variant="outline" onClick={() => navigate("/explore")}>
          Return to Explore
        </Button>
      </div>
    );

  return (
    <div className="bg-canvas pb-20">
      <div className="relative h-64 md:h-96 w-full">
        <img
          src={shop.image_url}
          alt={shop.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <button
          type="button"
          onClick={() => navigate(from ?? "/explore")}
          aria-label="Back to Explore"
          className="absolute top-6 left-6 bg-canvas/90 backdrop-blur border border-line p-2.5 rounded-lg text-ink hover:bg-ink hover:text-canvas transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="container-page -mt-20 relative z-10">
        <div className="max-w-3xl mx-auto bg-card rounded-xl border border-line p-8 md:p-12">
          <div className="flex justify-between items-start mb-5">
            <div>
              <Badge variant="accent">{shop.category}</Badge>
              <h1 className="text-4xl md:text-5xl font-extrabold text-ink mt-5 tracking-tight leading-none">
                {shop.name}
              </h1>
              <p className="text-ink-muted font-medium mt-4 flex items-center gap-2 text-sm">
                <MapPin size={15} className="text-accent" /> {shop.location}
              </p>
            </div>
          </div>

          <p className="text-ink-muted text-lg leading-relaxed mb-10 font-medium">
            {shop.description}
          </p>

          <div className="grid grid-cols-2 gap-5 mb-10">
            <div className="bg-surface p-6 rounded-lg border border-line">
              <Users className="text-ink-muted mb-3" size={22} />
              <p className="font-mono text-[11px] text-ink-muted uppercase tracking-[0.2em]">
                In line
              </p>
              <p className="text-3xl font-extrabold text-ink font-mono">
                {shop.currentQueue}
              </p>
            </div>
            <div className="bg-surface p-6 rounded-lg border border-line">
              <Clock className="text-ink-muted mb-3" size={22} />
              <p className="font-mono text-[11px] text-ink-muted uppercase tracking-[0.2em]">
                Est. wait
              </p>
              <p className="text-3xl font-extrabold text-ink font-mono">
                {estimateWaitMinutes(shop.currentQueue, shop.avgWaitMinutes)}m
              </p>
            </div>
          </div>

          <Button
            onClick={handleJoinQueue}
            disabled={isJoining}
            size="lg"
            className="w-full"
          >
            {isJoining ? "Joining…" : "Join the queue"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShopDetails;
