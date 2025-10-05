import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export type PhaseTone =
  | "awareness"
  | "acceptance"
  | "processing"
  | "reframing"
  | "integration"
  | "maintenance";

interface PhaseBadgeProps extends Omit<ComponentProps<typeof Badge>, "variant"> {
  label: string;
  tone: PhaseTone;
}

const toneToClass: Record<PhaseBadgeProps["tone"], string> = {
  awareness: "bg-awareness/15 text-awareness-bright",
  acceptance: "bg-acceptance/15 text-acceptance-bright",
  processing: "bg-processing/15 text-processing-bright",
  reframing: "bg-reframing/15 text-reframing-bright",
  integration: "bg-integration/15 text-integration-bright",
  maintenance: "bg-maintenance/15 text-maintenance-bright",
};

export const PhaseBadge = ({ label, tone, className, ...props }: PhaseBadgeProps) => (
  <Badge
    variant="secondary"
    className={cn("border border-white/10 font-medium", toneToClass[tone], className)}
    {...props}
  >
    {label}
  </Badge>
);

export default PhaseBadge;
