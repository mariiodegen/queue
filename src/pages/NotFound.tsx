import React from "react";
import { Link } from "react-router-dom";
import { buttonClasses, EmptyState } from "../components/ui";
import { EmptyTicketIllustration } from "../components/graphics";

const NotFound: React.FC = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center p-6">
    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent font-bold mb-4">
      Error 404
    </p>
    <h1 className="text-8xl font-extrabold tracking-tighter text-ink mb-2">
      404
    </h1>
    <EmptyState
      icon={<EmptyTicketIllustration className="w-40" />}
      title="Lost in line?"
      description="The page you're looking for doesn't exist."
      action={
        <Link to="/" className={buttonClasses("primary", "md")}>
          Back to home
        </Link>
      }
    />
  </div>
);

export default NotFound;
