import { cn } from "@/lib/utils";

export function SectionTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-heading text-[2.125rem] leading-tight tracking-tight text-balance md:text-[2.625rem] xl:text-[3.25rem]",
        className,
      )}
      {...props}
    />
  );
}
