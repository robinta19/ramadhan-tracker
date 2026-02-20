"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Checkbox = React.forwardRef<
    HTMLInputElement,
    Omit<React.ComponentProps<"input">, "type">
>(({ className, ...props }, ref) => {
    return (
        <input
            type="checkbox"
            className={cn(
                "peer h-5 w-5 shrink-0 rounded-md border border-slate-300 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 checked:bg-slate-900 checked:border-slate-900 accent-slate-900 transition-all",
                className
            )}
            ref={ref}
            {...props}
        />
    );
});
Checkbox.displayName = "Checkbox";

export { Checkbox };
