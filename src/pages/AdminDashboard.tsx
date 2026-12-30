import { useEffect, useRef } from "react";
import { useUser } from "@clerk/clerk-react";
import { toast } from "sonner";
import BusinessOnboarding from "../components/BusinessOnboarding";
import ShopAdminDashboard from "../components/ShopAdminDashboard";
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
      {shop ? (
        <ShopAdminDashboard shop={shop} />
      ) : (
        <BusinessOnboarding onComplete={() => void refetch()} />
      )}
    </div>
  );
};
