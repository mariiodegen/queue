import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const EmptyState = ({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) => (
  <div className={cn("text-center py-14 px-6", className)}>
    {icon && <div className="mb-6 flex justify-center">{icon}</div>}
    <h2 className="text-2xl font-extrabold text-ink tracking-tight">{title}</h2>
    {description && (
      <p className="text-ink-muted font-medium mt-2 max-w-sm mx-auto">
        {description}
      </p>
    )}
    {action && <div className="mt-7">{action}</div>}
  </div>
);

export default EmptyState;
