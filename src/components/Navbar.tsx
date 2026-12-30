import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SignedIn, SignedOut, useAuth } from "@clerk/clerk-react";
import { Logo } from "./graphics";
import { Menu, X } from "./icons";
import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import { buttonClasses } from "./ui";

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  [
    "font-mono text-xs uppercase tracking-[0.14em] font-bold pb-1 border-b-2 transition-colors",
    isActive ? "border-accent text-ink" : "border-transparent text-ink-muted hover:text-ink",
  ].join(" ");

const mobileLinkClasses = ({ isActive }: { isActive: boolean }) =>
  [
    "px-3 py-3 rounded-lg font-mono text-xs uppercase tracking-[0.14em] font-bold transition-colors",
    isActive ? "bg-surface text-accent" : "text-ink hover:bg-surface",
  ].join(" ");

const Navbar = () => {
  const { isLoaded } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 bg-canvas/90 backdrop-blur border-b border-line"
    >
      <div className="container-page h-16 flex items-center justify-between">
        <Link to="/" onClick={closeMenu} aria-label="Q-LINE home">
          <Logo />
        </Link>

        <div className="hidden sm:flex items-center gap-6 md:gap-8">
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
            <div
              className="w-9 h-9 rounded-full bg-surface border border-line"
              aria-hidden
            />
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

        <div className="flex sm:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-line text-ink-muted hover:text-ink hover:border-ink transition-colors"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden border-t border-line bg-card">
          <div className="container-page py-4 flex flex-col gap-1">
            <NavLink to="/explore" onClick={closeMenu} className={mobileLinkClasses}>
              Explore
            </NavLink>

            <SignedIn>
              <NavLink to="/my-queue" onClick={closeMenu} className={mobileLinkClasses}>
                My Queue
              </NavLink>
              <NavLink to="/admin" onClick={closeMenu} className={mobileLinkClasses}>
                Business Hub
              </NavLink>
            </SignedIn>

            <SignedOut>
              <NavLink to="/login" onClick={closeMenu} className={mobileLinkClasses}>
                Login
              </NavLink>
            </SignedOut>

            {isLoaded && (
              <SignedIn>
                <div className="pt-3 mt-2 border-t border-line flex justify-between items-center">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted font-bold">
                    Account
                  </span>
                  <ProfileMenu />
                </div>
              </SignedIn>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
