// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { cn } from "@/lib/utils";
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("rounded-control bg-raised motion-safe:animate-pulse", className)} />;
}
