import { cn } from "@/lib/utils";

/** The Sutra wordmark. The mark is the one place orange appears. */
export function Logo({ className }: { className?: string }) {
    return (
        <span className={cn("inline-flex items-center gap-2 font-onest text-xl font-medium tracking-tight", className)}>
            <span aria-hidden="true" className="text-brand">✦</span>
            Sutra
        </span>
    );
}
