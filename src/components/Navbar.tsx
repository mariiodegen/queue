import { Link, NavLink } from "react-router-dom";
import { SignedIn, SignedOut, useAuth } from "@clerk/clerk-react";
import { Logo } from "./graphics";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import { buttonClasses } from "./ui";

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  [
    "font-mono text-xs uppercase tracking-[0.14em] font-bold pb-1 border-b-2 transition-colors",
    isActive ? "border-accent text-ink" : "border-transparent text-ink-muted hover:text-ink",
  ].join(" ");

const Navbar = () => {
  const { isLoaded } = useAuth();

  return (
    <nav className="flex justify-between items-center px-6 md:px-10 h-16 bg-canvas/90 backdrop-blur border-b border-line sticky top-0 z-50">
      <Link to="/" aria-label="Q-LINE home">
        <Logo />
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
              <ProfileMenu />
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
