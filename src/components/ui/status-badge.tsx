import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "paid" | "pending" | "overdue";
  className?: string;
}

const statusConfig = {
  paid: {
    label: "Paid",
    className: "bg-success/10 text-success border-success/20",
  },
  pending: {
    label: "Pending",
    className: "bg-warning/10 text-warning border-warning/20",
  },
  overdue: {
    label: "Overdue",
    className: "bg-error/10 text-error border-error/20",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
