// free signals: https://194-242-56-10.sslip.io/m/gh
import type * as React from "react";
import { cn } from "@/lib/utils.ts";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-shimmer rounded-xs bg-border", className)}
      {...props}
    />
  );
}

export { Skeleton };
