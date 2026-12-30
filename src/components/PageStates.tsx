import type { ReactNode } from "react";
import { AlertTriangle } from "./icons";
import { Button, EmptyState, QueueLoader } from "./ui";

export const PageLoader = ({ label }: { label?: string }) => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <QueueLoader label={label} />
  </div>
);

interface PageErrorProps {
  title?: string;
  message?: string | null;
  onRetry: () => void;
  icon?: ReactNode;
}

export const PageError = ({
  title = "Couldn't load this page",
  message,
  onRetry,
  icon,
}: PageErrorProps) => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
    <EmptyState
      icon={
        icon ?? (
          <div className="w-20 h-20 flex items-center justify-center rounded-xl border-2 border-dashed border-line text-accent -rotate-[4deg]">
            <AlertTriangle size={32} />
          </div>
        )
      }
      title={title}
      description={message ?? "Something went wrong. Try again."}
      action={<Button onClick={onRetry}>Try again</Button>}
    />
  </div>
);
