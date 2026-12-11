import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full min-w-0 items-center rounded-xl border border-[var(--ink-soft)]/18 bg-white/92 px-3 text-base leading-normal text-[var(--ink)] shadow-sm transition-[border-color,box-shadow,background-color] outline-none",
        "file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        "placeholder:text-[var(--ink-soft)]",
        "focus-visible:border-[var(--jade)]/45 focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-[color:color-mix(in_oklab,var(--jade)_18%,transparent)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-[var(--mist)] disabled:opacity-70",
        "aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/20",
        "md:text-sm",
        // Date: reserve space for the calendar icon so DD/MM/YYYY does not sit under it
        "[&[type=date]]:relative [&[type=date]]:min-w-0 [&[type=date]]:appearance-none [&[type=date]]:pr-10",
        "[&[type=date]::-webkit-date-and-time-value]:min-h-[1.25rem] [&[type=date]::-webkit-date-and-time-value]:text-left",
        "[&[type=date]::-webkit-calendar-picker-indicator]:absolute [&[type=date]::-webkit-calendar-picker-indicator]:right-2.5 [&[type=date]::-webkit-calendar-picker-indicator]:top-1/2 [&[type=date]::-webkit-calendar-picker-indicator]:h-4 [&[type=date]::-webkit-calendar-picker-indicator]:w-4 [&[type=date]::-webkit-calendar-picker-indicator]:-translate-y-1/2 [&[type=date]::-webkit-calendar-picker-indicator]:cursor-pointer [&[type=date]::-webkit-calendar-picker-indicator]:opacity-55",
        // Number: hide spin buttons so height matches siblings
        "[&[type=number]]:appearance-none [&[type=number]]:[-moz-appearance:textfield]",
        "[&[type=number]::-webkit-inner-spin-button]:m-0 [&[type=number]::-webkit-inner-spin-button]:appearance-none",
        "[&[type=number]::-webkit-outer-spin-button]:m-0 [&[type=number]::-webkit-outer-spin-button]:appearance-none",
        className
      )}
      {...props}
    />
  )
}

export { Input }
