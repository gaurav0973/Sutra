"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Transparent at the top, blurred only after scrolling. */
export function SiteHeader() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 0);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={cn(
                "sticky top-0 z-50 transition-[backdrop-filter,background-color] duration-300",
                scrolled ? "bg-background/60 backdrop-blur-md" : "bg-transparent",
            )}
        >
            <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 sm:px-12">
                <Link href="/" className="rounded-md">
                    <Logo />
                </Link>
                <div className="flex items-center gap-2">
                    <ThemeSwitcher />
                    <Button asChild variant="ghost" size="sm">
                        <Link href="/sign-in">Sign in</Link>
                    </Button>
                </div>
            </nav>
        </header>
    );
}
