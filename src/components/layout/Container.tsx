import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return <div id={id} className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}
