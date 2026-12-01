import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, onFocus, onBlur, ...props }, ref) => {
    const cancelFocusScroll = React.useRef<(() => void) | null>(null);

    React.useEffect(() => () => cancelFocusScroll.current?.(), []);

    const handleFocus: React.FocusEventHandler<HTMLInputElement> = (event) => {
      onFocus?.(event);
      cancelFocusScroll.current?.();
      if (!window.matchMedia("(pointer: coarse)").matches) return;

      const input = event.currentTarget;
      const viewport = window.visualViewport;
      let timer: ReturnType<typeof setTimeout>;
      const keepVisible = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (document.activeElement === input) {
            // Scroll nested previews too, after the keyboard finishes opening.
            input.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
          }
        }, 350);
      };
      viewport?.addEventListener("resize", keepVisible);
      window.addEventListener("resize", keepVisible);
      keepVisible();
      cancelFocusScroll.current = () => {
        clearTimeout(timer);
        viewport?.removeEventListener("resize", keepVisible);
        window.removeEventListener("resize", keepVisible);
      };
    };

    return (
      <input
        type={type}
        className={cn(
          "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className,
        )}
        ref={ref}
        {...props}
        onFocus={handleFocus}
        onBlur={(event) => {
          cancelFocusScroll.current?.();
          cancelFocusScroll.current = null;
          onBlur?.(event);
        }}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
