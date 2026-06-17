import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}

export function PageContainer({
  children,
  className,
  size = "wide",
}: PageContainerProps) {
  return (
    <main
      className={cn(
        "min-h-[calc(100vh-4rem)] min-w-0 w-full max-w-full overflow-x-hidden px-4 py-5 sm:px-6 xl:px-8",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto min-w-0 w-full max-w-full",
          size === "wide" && "max-w-[1380px]",
          size === "default" && "max-w-6xl",
          size === "narrow" && "max-w-3xl",
        )}
      >
        {children}
      </div>
    </main>
  );
}

export default PageContainer;