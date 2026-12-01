import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  size = 28,
  tone = "color",
  priority = false,
}: {
  className?: string;
  size?: number;
  tone?: "color" | "onDark";
  priority?: boolean;
}) {
  const src = tone === "onDark" ? "/brand/mark-on-dark.png" : "/brand/mark.png";
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 object-contain", className)}
      aria-hidden
    />
  );
}
