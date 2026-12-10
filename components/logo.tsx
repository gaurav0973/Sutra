import { cn } from "@/lib/utils";

/** The Sutra mark: one thread folding into an "S", ending in a bead. */
export function LogoMark({ className }: { className?: string }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" className={cn("size-7", className)}>
            <rect width="64" height="64" rx="15" fill="#141211" />
            <path
                d="M43 19.5C40 15.5 35 14 30.5 14.8C23.5 16 20.5 22.5 25 27C29 31 38 31.5 41.5 36.5C44.5 41 41 48 33.5 49.5C28 50.5 23 48.5 20.5 44.5"
                stroke="#FF9A3D"
                strokeWidth="5.5"
                strokeLinecap="round"
            />
            <circle cx="19" cy="42" r="4.2" fill="#FFF3E6" />
        </svg>
    );
}

/** The Sutra wordmark with its mark. */
export function Logo({ className }: { className?: string }) {
    return (
        <span className={cn("inline-flex items-center gap-2 font-onest text-xl font-medium tracking-tight", className)}>
            <LogoMark />
            Sutra
        </span>
    );
}
