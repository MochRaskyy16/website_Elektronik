"use client";

import * as React from "react";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-emerald-600" />,
        info: <InfoIcon className="size-4 text-blue-600" />,
        warning: <TriangleAlertIcon className="size-4 text-amber-600" />,
        error: <OctagonXIcon className="size-4 text-red-600" />,
        loading: <Loader2Icon className="size-4 animate-spin text-slate-600" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            "bg-white text-slate-900 border border-slate-200 rounded-md shadow-xs",
          description: "text-slate-600",
          actionButton: "bg-slate-900 text-white",
          cancelButton: "bg-slate-100 text-slate-700",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
