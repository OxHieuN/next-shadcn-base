import { cn } from "@/lib/utils";

export const Container = ({
  className,
  children,
  ...props
}: React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>) => {
  return (
    <div className={cn("w-full px-4 max-w-6xl mx-auto", className)} {...props}>
      {children}
    </div>
  );
};
