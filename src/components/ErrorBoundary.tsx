import React from "react";
import { AlertTriangle } from "./icons";
import { EmptyTicketIllustration } from "./graphics";
import { buttonClasses } from "./ui";

interface Props {
  children: React.ReactNode;
}

interface State {
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
          <div className="relative mb-6">
            <EmptyTicketIllustration className="w-40" />
            <span className="absolute -bottom-1 -right-2 w-9 h-9 rounded-lg bg-card border border-line flex items-center justify-center text-accent">
              <AlertTriangle size={18} />
            </span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent font-bold mb-3">
            Something broke
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink mb-3">
            This page lost its place in line
          </h2>
          <p className="text-ink-muted font-medium mb-8 max-w-md">
            An unexpected error occurred. Reloading usually fixes it.
          </p>
          <button
            onClick={() => window.location.reload()}
            className={buttonClasses("primary", "md")}
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
