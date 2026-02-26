import { cn } from "../../utils/cn";

export function Skeleton({ className, ...props }) {
    return (
        <div
            className={cn("animate-pulse rounded-md bg-white/20 dark:bg-white/5 backdrop-blur-md shadow-inner border border-white/10", className)}
            {...props}
        />
    );
}
