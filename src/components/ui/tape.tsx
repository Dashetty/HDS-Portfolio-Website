import { cn } from "@/lib/utils";

export function Tape({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("masking-tape pointer-events-none absolute z-20 rounded-xs", className)} />;
}
