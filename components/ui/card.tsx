import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/12 bg-white/[0.075] shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-2xl",
        className,
      )}
      {...props}
    />
  );
}
