import type { ReactNode } from "react";
import { RedirectToSignIn, useAuth } from "@clerk/clerk-react";
import { PageLoader } from "./PageStates";

/** Keeps protected routes on a loader while Clerk boots, instead of blank. */
const RequireAuth = ({ children }: { children: ReactNode }) => {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) return <PageLoader label="Checking your pass…" />;
  if (!isSignedIn) return <RedirectToSignIn />;
  return <>{children}</>;
};

export default RequireAuth;
