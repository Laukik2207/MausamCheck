import { cn } from "../../utils/cn";

export function Skeleton({ className, ...props }) {
    return (
        <div
            className={cn("animate-pulse rounded-md bg-muted dark:bg-muted/50", className)}
            {...props}
        />
    );
}
