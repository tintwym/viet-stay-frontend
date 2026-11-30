import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full resize-none rounded-xl border border-[var(--ink-soft)]/18 bg-white/92 px-3 py-2.5 text-base leading-normal text-[var(--ink)] shadow-sm transition-[border-color,box-shadow,background-color] outline-none placeholder:text-[var(--ink-soft)]/75 focus-visible:border-[var(--jade)]/45 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-[color:color-mix(in_oklab,var(--jade)_18%,transparent)] disabled:cursor-not-allowed disabled:bg-[var(--mist)] disabled:opacity-70 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
