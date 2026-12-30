import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { toast } from "sonner";
import BusinessOnboarding from "../components/BusinessOnboarding";
import ShopAdminDashboard from "../components/ShopAdminDashboard";
import { ArrowUpRight } from "../components/icons";
import { buttonClasses } from "../components/ui";
import { PageError, PageLoader } from "../components/PageStates";
import { useSessionReady } from "../lib/session-context";
import { errorMessage } from "../lib/errorMessage";
import {
  useGetMyShopQuery,
  useSyncProfileMutation,
} from "../store/api";

export const AdminDash = () => {
  const { user } = useUser();
  const ready = useSessionReady();
  const [syncProfile] = useSyncProfileMutation();
  const syncedFor = useRef<string | null>(null);

  const {
    data: shop,
    isLoading,
    error,
    refetch,
  } = useGetMyShopQuery(user?.id ?? "", { skip: !user || !ready });

  useEffect(() => {
    if (!ready || !user || syncedFor.current === user.id) return;
    syncedFor.current = user.id;
    syncProfile({
      id: user.id,
      fullName: user.fullName,
      avatarUrl: user.imageUrl,
    })
      .unwrap()
      .catch((err) => {
        toast.warning("Couldn't sync your profile", {
          description: errorMessage(err),
        });
      });
  }, [ready, user, syncProfile]);

  if (!ready || isLoading) return <PageLoader label="Setting up your hub…" />;

  if (error)
    return (
      <PageError
        title="Couldn't load your business"
        message={errorMessage(error)}
        onRetry={() => void refetch()}
      />
    );

  return (
    <div className="container-page py-16 md:py-20">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-[10px] font-bold text-accent uppercase tracking-[0.3em] mb-3">
            Business hub
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight leading-none text-ink">
            {shop ? shop.name : "Open your shop"}
          </h1>
          <p className="text-ink-muted font-medium mt-3">
            {shop
              ? "Your live waitlist, managed from anywhere."
              : "Put your line online in four short steps."}
          </p>
        </div>

        {shop && (
          <Link
            to={`/shop/${shop.id}`}
            className={buttonClasses("outline", "sm")}
          >
            View public page <ArrowUpRight size={14} />
          </Link>
        )}
      </header>

      {shop ? (
        <ShopAdminDashboard shop={shop} />
      ) : (
        <BusinessOnboarding onComplete={() => void refetch()} />
      )}
    </div>
  );
};
