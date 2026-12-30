import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";
import { LayoutDashboard, LogOut, Ticket, User } from "./icons";

const ProfileMenu = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!user) return null;

  const initials = (user.fullName || user.username || "Q")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const items = [
    { to: "/my-queue", label: "My Queue", Icon: Ticket },
    { to: "/admin", label: "Business Hub", Icon: LayoutDashboard },
    { to: "/profile", label: "Account", Icon: User },
  ];

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        onClick={() => setOpen((prev) => !prev)}
        className="w-9 h-9 rounded-lg border-2 border-accent overflow-hidden bg-surface flex items-center justify-center text-xs font-mono font-bold text-ink hover:opacity-90 transition-opacity"
      >
        {user.imageUrl ? (
          <img
            src={user.imageUrl}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          initials
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Account"
          className="absolute right-0 mt-2 w-64 bg-card border border-ink rounded-xl shadow-[4px_4px_0_0_var(--ink)] z-50 overflow-hidden"
        >
          <div className="p-4 border-b border-line">
            <p className="font-bold text-sm text-ink truncate">
              {user.fullName || user.username}
            </p>
            <p className="font-mono text-[11px] text-ink-muted truncate mt-0.5">
              {user.primaryEmailAddress?.emailAddress ?? "Signed in"}
            </p>
          </div>

          <div className="p-1.5">
            {items.map(({ to, label, Icon }) => (
              <Link
                key={to}
                to={to}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-ink hover:bg-surface transition-colors"
              >
                <Icon size={16} className="text-ink-muted" />
                {label}
              </Link>
            ))}
          </div>

          <div className="p-1.5 border-t border-line">
            <button
              type="button"
              role="menuitem"
              onClick={() => void signOut({ redirectUrl: "/" })}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-ink-muted hover:text-accent hover:bg-surface transition-colors"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
