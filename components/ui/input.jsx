import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full min-w-0 rounded-md border border-[#6d7585] bg-[#1c1f27] px-4 text-base text-ink outline-none placeholder:text-mist focus:border-accent",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
