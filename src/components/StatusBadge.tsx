import { cn } from "@/lib/utils";
import { statusLabels } from "@/lib/validations";
import { Clock, CheckCircle2, Settings, PartyPopper } from "lucide-react";

type Status = "DIAJUKAN" | "DISETUJUI" | "DIPROSES" | "SELESAI";

interface StatusBadgeProps {
  status: Status;
  className?: string;
  showIcon?: boolean;
}

const statusConfig: Record<Status, { icon: typeof Clock; className: string }> = {
  DIAJUKAN: {
    icon: Clock,
    className: "status-diajukan",
  },
  DISETUJUI: {
    icon: CheckCircle2,
    className: "status-disetujui",
  },
  DIPROSES: {
    icon: Settings,
    className: "status-diproses",
  },
  SELESAI: {
    icon: PartyPopper,
    className: "status-selesai",
  },
};

export function StatusBadge({ status, className, showIcon = true }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span className={cn("status-badge", config.className, className)}>
      {showIcon && <Icon className="h-3.5 w-3.5 mr-1.5" />}
      {statusLabels[status]}
    </span>
  );
}
