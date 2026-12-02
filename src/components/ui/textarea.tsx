import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:opacity-60 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/15 aria-invalid:border-red-500 aria-invalid:ring-red-500/15",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
