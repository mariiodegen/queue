import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import RequireAuth from "./components/RequireAuth";
import ScrollToTop from "./components/ScrollToTop";
import { PageLoader } from "./components/PageStates";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const SignUp = lazy(() => import("./pages/SignUp"));
const Explore = lazy(() => import("./pages/Explore"));
const MyQueue = lazy(() => import("./pages/MyQueue"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ShopDetail = lazy(() => import("./pages/ShopDetails"));
const UserProfilePage = lazy(() => import("./pages/UserProfile"));
const AdminDash = lazy(() => import("./pages/AdminDashboard").then((m) => ({ default: m.AdminDash })));

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-accent focus:text-on-accent focus:px-4 focus:py-2 focus:rounded-lg focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:font-bold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/shop/:id" element={<ShopDetail />} />

              {/* Clerk Auth Routes */}
              <Route path="/login/*" element={<Login />} />
              <Route path="/signup/*" element={<SignUp />} />

              {/* Protected Routes */}
              <Route path="/my-queue" element={<RequireAuth><MyQueue /></RequireAuth>} />
              <Route path="/admin" element={<RequireAuth><AdminDash /></RequireAuth>} />
              <Route path="/profile/*" element={<RequireAuth><UserProfilePage /></RequireAuth>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          unstyled: true,
          classNames: {
            toast:
              "bg-card border-2 border-ink text-ink rounded-lg shadow-[4px_4px_0_0_var(--ink)] px-4 py-3 flex items-center gap-3 font-medium text-sm w-full",
            title: "font-bold text-ink",
            description: "text-ink-muted text-xs font-medium mt-0.5",
            actionButton:
              "bg-accent text-on-accent font-mono text-[11px] uppercase tracking-[0.14em] font-bold px-3 py-1.5 rounded shrink-0",
            cancelButton: "text-ink-muted text-xs font-bold shrink-0",
            closeButton: "text-ink-muted ml-auto shrink-0",
          },
        }}
      />
    </div>
  );
}

export default App;
