"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { ChevronsDown } from "lucide-react";
import { Backdrop } from "@/components/backdrop";
import { Logo } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardText, CardTitle } from "@/components/ui/card";

const features = [
    {
        title: "Web research",
        description: "Sutra can search the web, read pages and research a topic in depth when your question needs it.",
    },
    {
        title: "Live responses",
        description: "Replies appear as they are written, with headings, tables and code blocks.",
    },
    {
        title: "Saved threads",
        description: "Every conversation is saved, so you can return to it and carry on where you left off.",
    },
];

const upcoming = [
    {
        title: "Branching conversations",
        description: "Fork a prompt and explore different lines of reasoning side by side.",
    },
    {
        title: "Thread search",
        description: "Find an earlier conversation by what was said in it.",
    },
    {
        title: "Bookmarks",
        description: "Keep the answers you want to come back to.",
    },
];

export default function HomePage() {
    const { userId, isSignedIn, isLoaded } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (isLoaded && isSignedIn && userId) {
            router.push(`/chat/${userId}`);
        }
    }, [isLoaded, isSignedIn, userId, router]);

    // Loading / redirecting state
    if (!isLoaded || (isSignedIn && userId)) {
        return (
            <div role="status" aria-label="Loading" className="flex min-h-screen items-center justify-center">
                <Logo className="motion-safe:animate-pulse" />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Backdrop />
            <SiteHeader />

            <main className="mx-auto w-full max-w-6xl flex-1 p-6 sm:p-12">
                <section className="flex flex-col items-center py-12 text-center sm:py-20">
                    <h1 className="max-w-4xl text-[42px] leading-tight font-semibold tracking-tight md:text-6xl lg:text-7xl">
                        A thread connecting ideas
                    </h1>
                    <p className="mt-6 max-w-2xl text-base text-neutral-700 md:text-xl dark:text-neutral-400">
                        Chat with an assistant that can <span className="highlight">research the web</span>, and keep
                        every conversation as a thread you can return to.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Button asChild variant="solid">
                            <Link href="/sign-in">Get started</Link>
                        </Button>
                        <Button asChild variant="outline">
                            <a href="#features">
                                <ChevronsDown aria-hidden="true" />
                                Explore features
                            </a>
                        </Button>
                    </div>
                </section>

                <section id="features" aria-labelledby="features-title" className="scroll-mt-24 pt-8">
                    <h2 id="features-title" className="text-2xl font-medium sm:text-[30px]">
                        Features
                    </h2>
                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {features.map((feature) => (
                            <Card key={feature.title}>
                                <CardBody className="p-5">
                                    <CardTitle>{feature.title}</CardTitle>
                                    <CardText className="line-clamp-none text-sm">{feature.description}</CardText>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="upcoming-title">
                    <h2 id="upcoming-title" className="mt-16 text-2xl font-medium sm:mt-20 sm:text-[30px]">
                        Coming soon
                    </h2>
                    <p className="mt-2 text-gray-600 sm:text-lg dark:text-gray-300">
                        Planned for a future release, and not available yet.
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {upcoming.map((feature) => (
                            <Card key={feature.title}>
                                <CardBody className="p-5">
                                    <CardTitle>{feature.title}</CardTitle>
                                    <CardText className="line-clamp-none text-sm">{feature.description}</CardText>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="why-title">
                    <h2 id="why-title" className="mt-16 text-2xl font-medium sm:mt-20 sm:text-[30px]">
                        Why Sutra
                    </h2>
                    <p className="mt-2 max-w-3xl text-gray-600 sm:text-lg dark:text-gray-300">
                        In Sanskrit, <span className="highlight">sutra means thread</span>, the fundamental connector of
                        ideas. Just as threads weave into rope and ropes bind bridges together, your conversations
                        build into knowledge. Every thought connected, every insight preserved.
                    </p>
                </section>
            </main>

            <footer className="relative px-6 py-8 font-montserrat before:absolute before:top-0 before:left-1/2 before:h-px before:w-full before:max-w-[1440px] before:-translate-x-1/2 before:bg-amber-600 before:opacity-10 before:[mask-image:linear-gradient(90deg,transparent_0%,black_40%,black_60%,transparent_100%)] dark:before:bg-orange-300">
                <p className="text-center text-xs text-muted-foreground">
                    &copy; {new Date().getFullYear()} Sutra AI
                </p>
            </footer>
        </div>
    );
}
