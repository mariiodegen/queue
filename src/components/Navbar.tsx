import { Link, NavLink, useNavigate } from "react-router-dom";
import { SignedIn, SignedOut, UserButton, useAuth } from "@clerk/clerk-react";
import { LayoutDashboard } from "./icons";
import { LogoMark } from "./graphics";
import ThemeToggle from "./ThemeToggle";
import { buttonClasses } from "./ui";

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  [
    "font-mono text-xs uppercase tracking-[0.14em] font-bold pb-1 border-b-2 transition-colors",
    isActive ? "border-accent text-ink" : "border-transparent text-ink-muted hover:text-ink",
  ].join(" ");

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoaded } = useAuth();

  return (
    <nav className="flex justify-between items-center px-6 md:px-10 h-16 bg-canvas/90 backdrop-blur border-b border-line sticky top-0 z-50">
      <Link
        to="/"
        className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-ink"
      >
        <span className="bg-accent text-on-accent p-1.5 rounded-md flex items-center justify-center">
          <LogoMark size={20} />
        </span>
        Q-LINE
      </Link>

      <div className="flex items-center gap-6 md:gap-8">
        <NavLink to="/explore" className={linkClasses}>
          Explore
        </NavLink>

        <SignedIn>
          <NavLink to="/my-queue" className={linkClasses}>
            My Queue
          </NavLink>
        </SignedIn>

        <ThemeToggle />

        {!isLoaded ? (
          <div className="w-9 h-9 rounded-full bg-surface animate-pulse" aria-hidden />
        ) : (
          <>
            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    userButtonPopoverCard: {
                      width: "240px",
                      maxWidth: "240px",
                      borderRadius: "0.75rem",
                      border: "1px solid var(--line)",
                      backgroundColor: "var(--card)",
                    },
                    userButtonMenuItem__manageAccount: { display: "none" },
                    userButtonPopoverFooter: { display: "none" },
                    userButtonAvatarBox: { border: "2px solid var(--accent)" },
                  },
                }}
              >
                <UserButton.MenuItems>
                  <UserButton.Action
                    label="Business Hub"
                    labelIcon={<LayoutDashboard size={16} />}
                    onClick={() => navigate("/admin")}
                  />
                </UserButton.MenuItems>
              </UserButton>
            </SignedIn>

            <SignedOut>
              <NavLink to="/login" className={buttonClasses("primary", "sm")}>
                Login
              </NavLink>
            </SignedOut>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
